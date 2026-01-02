import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuthDocument = Auth & Document;

@Schema({ timestamps: true })
export class Auth {

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true, unique: true })
  phone: string;

  @Prop({ default: false, type: Boolean })
  emailVerified: boolean;

  @Prop({ type: String }) // explicitly set type
  emailVerifiedToken: string;

  @Prop({ type: String }) // explicitly set type
  token: string;
}

export const AuthSchema = SchemaFactory.createForClass(Auth);
