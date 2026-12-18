
import { Telegraf } from 'telegraf';
import * as dotenv from 'dotenv';

dotenv.config();

const token = process.env.BOT_TOKEN;
const shopUrl = process.env.SHOP_URL;

if (!token) {
    throw new Error('BOT_TOKEN topilmadi! .env faylni tekshiring.');
}

if (!shopUrl || !shopUrl.startsWith('https://')) {
    throw new Error('SHOP_URL uchun haqiqiy HTTPS manzil kiriting!');
}

const bot = new Telegraf(token);

bot.start(async (ctx) => {
    await ctx.reply(
        '🛍 BOTSELL ga xush kelibsiz!\n\nMahsulotlarni ko‘rish uchun tugmani bosing.',
        {
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: '🛒 Do‘konni ochish',
                            web_app: {
                                url: shopUrl,
                            },
                        },
                    ],
                ],
            },
        },
    );
});

bot.launch();

console.log('🤖 BOTSELL Telegram bot ishga tushdi!');
