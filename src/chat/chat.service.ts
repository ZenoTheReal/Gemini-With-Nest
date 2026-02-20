import { Injectable, InternalServerErrorException, OnModuleInit  } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { CreateMessageDto } from './dto/create-message.dto';
import { Message } from './interfaces/message.interface';

@Injectable()
export class ChatService implements OnModuleInit  {
  private genAI: GoogleGenerativeAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined');
    }

    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async onModuleInit() {
    console.log(this.createMessage({query: "Help me with coding", user: "Zeno"}) );
  }

  async createMessage(createMessageDto: CreateMessageDto): Promise<Message> {
    try {
      const model = this.genAI.getGenerativeModel({
        model: 'gemini-3-flash-preview',
        systemInstruction: {
          role: 'system',
          parts: [
            {
              text: 'You are a helpful AI assistant.',
            },
          ],
        },
      });

      const result = await model.generateContent({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: createMessageDto.query,
              },
            ],
          },
        ],
      });

      const response = result.response.text();

      return {
        query: response, // keeping your structure
        user: createMessageDto.user,
        createdAt: new Date(),
      };
    } catch (error) {
      console.error('Gemini Error:', error);
      throw new InternalServerErrorException('AI generation failed');
    }
  }
}