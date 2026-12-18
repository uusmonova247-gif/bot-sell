
import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    emoji: string;
}

export interface Order {
    id: number;
    product: Product;
    telegramId: string;
    status: string;
    createdAt: Date;
}

@Injectable()
export class ShopService {
    private products: Product[] = [
        { id: 1, name: 'Oddiy Telegram bot', price: 30000, description: 'Oddiy menyu', emoji: '🤖' },
        { id: 2, name: 'Admin bot', price: 50000, description: 'Admin boshqaruvi', emoji: '👨‍💻' },
        { id: 3, name: 'Do‘kon boti', price: 70000, description: 'Mahsulot va buyurtmalar', emoji: '🛒' },
        { id: 4, name: 'Buyurtma bot', price: 80000, description: 'Buyurtmalar tizimi', emoji: '📦' },
        { id: 5, name: 'AI ChatGPT bot', price: 100000, description: 'AI yordamchi', emoji: '🧠' },
        { id: 6, name: 'Professional bot', price: 150000, description: 'Professional imkoniyatlar', emoji: '🚀' },
    ];

    private orders: Order[] = [];
    private nextOrderId = 1;

    // Foydalanuvchilarning oxirgi faollik vaqti
    private activity = new Map<string, number>();

    getProducts(): Product[] {
        return this.products;
    }

    recordActivity(telegramId: string) {
        if (!telegramId || typeof telegramId !== 'string') {
            throw new NotFoundException('Telegram ID noto‘g‘ri');
        }

        this.activity.set(telegramId, Date.now());
        return { message: 'Faollik saqlandi' };
    }

    getAnalytics() {
        const now = Date.now();
        const day = 24 * 60 * 60 * 1000;
        const week = 7 * day;
        const month = 30 * day;

        const times = Array.from(this.activity.values());

        return {
            FAU: times.filter(time => now - time < day).length,
            WAU: times.filter(time => now - time < week).length,
            MAU: times.filter(time => now - time < month).length,
        };
    }

    createOrder(productId: number, telegramId: string) {
        const product = this.products.find(p => p.id === Number(productId));

        if (!product) {
            throw new NotFoundException('Mahsulot topilmadi');
        }

        if (!telegramId || typeof telegramId !== 'string') {
            throw new NotFoundException('Telegram ID noto‘g‘ri');
        }

        this.recordActivity(telegramId);

        const order: Order = {
            id: this.nextOrderId++,
            product,
            telegramId,
            status: 'Yangi',
            createdAt: new Date(),
        };

        this.orders.push(order);

        return {
            message: 'Buyurtma qabul qilindi!',
            order,
        };
    }

    getOrders(): Order[] {
        return this.orders;
    }

    updateOrder(id: number, status: string) {
        const order = this.orders.find(item => item.id === id);

        if (!order) {
            throw new NotFoundException('Buyurtma topilmadi');
        }

        const allowedStatuses = ['Yangi', 'Jarayonda', 'Bajarildi', 'Bekor qilindi'];

        if (!allowedStatuses.includes(status)) {
            throw new NotFoundException('Buyurtma holati noto‘g‘ri');
        }

        order.status = status;
        return { message: 'Buyurtma holati yangilandi!', order };
    }
}

