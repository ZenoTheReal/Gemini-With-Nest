import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateMessageDto } from './dto/create-message.dto';
import { Message } from './interfaces/message.interface';
export declare class ChatService implements OnModuleInit {
    private configService;
    private genAI;
    constructor(configService: ConfigService);
    onModuleInit(): Promise<void>;
    createMessage(createMessageDto: CreateMessageDto): Promise<Message>;
}
