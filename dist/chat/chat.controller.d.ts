import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { Message } from './interfaces/message.interface';
export declare class ChatController {
    private readonly chatService;
    constructor(chatService: ChatService);
    createMessage(createMessageDto: CreateMessageDto): Promise<Message>;
}
