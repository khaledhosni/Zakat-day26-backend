import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaErrorFilter implements ExceptionFilter {
  catch(e: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const status = e.code === 'P2025' ? 404 : ['P2002','P2003','P2034'].includes(e.code) ? 409 : 500;
    host.switchToHttp().getResponse().status(status).json({ statusCode: status, message: status === 404 ? 'Record not found' : status === 409 ? 'Conflicting data or concurrent update; retry if appropriate' : 'Database error' });
  }
}
