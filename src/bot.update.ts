
import { Update, Start, Action, Ctx } from 'nestjs-telegraf';
import { Context, Markup } from 'telegraf';

@Update()
export class BotUpdate {
    @Start()
    async start(@Ctx() ctx: Context) {
        await ctx.reply(
            `👋 Assalomu alaykum!

⚡ BOT SELL do‘koniga xush kelibsiz!

🤖 Kerakli bo‘limni tanlang:`,
            Markup.inlineKeyboard([
                [Markup.button.callback('🤖 Botlar katalogi', 'catalog')],
                [Markup.button.callback('📦 Buyurtmalarim', 'orders')],
                [Markup.button.callback('💳 To‘lovlar', 'payments')],
                [Markup.button.callback('👨‍💻 Yordam', 'help')],
            ]),
        );
    }

    @Action('catalog')
    async catalog(@Ctx() ctx: Context) {
        await ctx.answerCbQuery();
        await ctx.reply('🤖 BOTLAR KATALOGI');
    }

    @Action('orders')
    async orders(@Ctx() ctx: Context) {
        await ctx.answerCbQuery();
        await ctx.reply('📦 Buyurtmalaringiz hozircha yo‘q.');
    }

    @Action('payments')
    async payments(@Ctx() ctx: Context) {
        await ctx.answerCbQuery();
        await ctx.reply('💳 To‘lov bo‘limi.');
    }

    @Action('help')
    async help(@Ctx() ctx: Context) {
        await ctx.answerCbQuery();
        await ctx.reply('👨‍💻 Admin: @ot_abekovich001');
    }
}
