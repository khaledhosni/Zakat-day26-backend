import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma } from '../../generated/prisma/client';
import { PaginationDto, pageArgs } from '../../common/pagination.dto';
import { BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
const include = {items:{include:{product:{select:{id:true,name:true,sku:true}}}},payment:true} as const;
@Injectable() export class OrdersRepository {
 constructor(private db:PrismaService){}
 async list(q:PaginationDto,userId?:number){const where={userId};const [data,total]=await this.db.$transaction([this.db.order.findMany({where,...pageArgs(q),orderBy:{id:'desc'},include}),this.db.order.count({where})]);return {data,total,page:q.page,limit:q.limit};}
 find(id:number,userId?:number){return this.db.order.findFirst({where:{id,userId},include});}
 checkout(userId:number,addressId:number){return this.db.$transaction(async tx=>{
  const address=await tx.address.findFirst({where:{id:addressId,userId}});if(!address)throw new NotFoundException('Address not found');
  const cart=await tx.cartItem.findMany({where:{userId},include:{product:true},orderBy:{productId:'asc'}});if(!cart.length)throw new BadRequestException('Cart is empty');
  let total=new Prisma.Decimal(0);
  for(const item of cart){const result=await tx.product.updateMany({where:{id:item.productId,active:true,stock:{gte:item.quantity}},data:{stock:{decrement:item.quantity}}});if(result.count!==1)throw new ConflictException('Insufficient stock: '+item.product.name);total=total.plus(item.product.price.mul(item.quantity));}
  const order=await tx.order.create({data:{userId,total,shippingAddress:address.street+', '+address.city+' | '+address.phone,items:{create:cart.map(i=>({productId:i.productId,quantity:i.quantity,unitPrice:i.product.price}))},payment:{create:{method:'COD',status:'PENDING',amount:total}}},include});
  await tx.cartItem.deleteMany({where:{userId}});return order;
 },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});}
 transition(id:number,next:string,userId?:number){return this.db.$transaction(async tx=>{
  const order=await tx.order.findFirst({where:{id,userId},include:{items:true}});if(!order)throw new NotFoundException();
  const allowed:Record<string,string[]>={PENDING:['CONFIRMED','CANCELLED'],CONFIRMED:['SHIPPED','CANCELLED'],SHIPPED:['DELIVERED'],DELIVERED:[],CANCELLED:[]};
  if(!allowed[order.status]?.includes(next)||(userId!==undefined&&(next!=='CANCELLED'||order.status!=='PENDING')))throw new BadRequestException('Invalid order status transition');
  const changed=await tx.order.updateMany({where:{id,status:order.status},data:{status:next}});if(changed.count!==1)throw new ConflictException('Order changed');
  if(next==='CANCELLED'){for(const item of order.items.sort((a,b)=>a.productId-b.productId))await tx.product.update({where:{id:item.productId},data:{stock:{increment:item.quantity}}});await tx.payment.update({where:{orderId:id},data:{status:'CANCELLED'}});}
  if(next==='DELIVERED')await tx.payment.update({where:{orderId:id},data:{status:'PAID'}});
  return tx.order.findUniqueOrThrow({where:{id},include});
 },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});}
}
