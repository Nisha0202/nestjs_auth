import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://Admin:Admin0202@cluster0.5cua0xk.mongodb.net/nest?retryWrites=true&w=majority&appName=Cluster0',
    ),
    AuthModule,
  ],
})
export class AppModule {}
