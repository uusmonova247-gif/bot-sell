
import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { ShopService } from './shop.service';

@Controller('shop')
export class ShopController {
    constructor(private readonly shopService: ShopService) { }

    @Get('products')
    getProducts() {
        return this.shopService.getProducts();
    }

    @Post('orders')
    createOrder(@Body() body: { productId: number; telegramId: string }) {
        return this.shopService.createOrder(body.productId, body.telegramId);
    }

    @Get('orders')
    getOrders() {
        return this.shopService.getOrders();
    }

    @Patch('orders/:id')
    updateOrder(@Param('id') id: string, @Body() body: { status: string }) {
        return this.shopService.updateOrder(Number(id), body.status);
    }

    @Post('activity')
    recordActivity(@Body() body: { telegramId: string }) {
        return this.shopService.recordActivity(body.telegramId);
    }

    @Get('analytics')
    getAnalytics() {
        return this.shopService.getAnalytics();
    }
}
