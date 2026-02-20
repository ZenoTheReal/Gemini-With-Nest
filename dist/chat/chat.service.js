"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const generative_ai_1 = require("@google/generative-ai");
let ChatService = class ChatService {
    constructor(configService) {
        this.configService = configService;
        const apiKey = this.configService.get('GEMINI_API_KEY');
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not defined');
        }
        this.genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
    }
    async onModuleInit() {
        console.log(await this.createMessage({ query: "Help me with coding", user: "Zeno" }));
    }
    async createMessage(createMessageDto) {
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
                query: response,
                user: createMessageDto.user,
                createdAt: new Date(),
            };
        }
        catch (error) {
            console.error('Gemini Error:', error);
            throw new common_1.InternalServerErrorException('AI generation failed');
        }
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], ChatService);
//# sourceMappingURL=chat.service.js.map