import { Request, Response } from 'express';
import { eCommerceService } from '../services/checkoutService';

export async function getProducts(req: Request, res: Response): Promise<void> {
  try {
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const search = req.query.search as string;

    const result = await eCommerceService.getProducts(page, limit, search);
    res.status(200).json({ status: 200, success: true, ...result });
  } catch (err: any) {
    res.status(500).json({ status: 500, success: false, error: err.message });
  }
}

export async function createProduct(req: Request, res: Response): Promise<void> {
  try {
    const { name, description, price, stock } = req.body;
    const product = await eCommerceService.createProduct(name, description, price, stock);
    res.status(201).json({ status: 201, success: true, data: product });
  } catch (err: any) {
    res.status(400).json({ status: 400, success: false, error: err.message });
  }
}

export async function createUser(req: Request, res: Response): Promise<void> {
  try {
    const { name, email } = req.body;
    const user = await eCommerceService.createUser(name, email);
    res.status(201).json({ status: 201, success: true, data: user });
  } catch (err: any) {
    res.status(400).json({ status: 400, success: false, error: err.message });
  }
}

export async function checkout(req: Request, res: Response): Promise<void> {
  try {
    const { userId, items } = req.body;
    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ status: 400, success: false, error: 'UserId and items array are required.' });
      return;
    }

    const order = await eCommerceService.executeAtomicCheckout(userId, items);
    res.status(201).json({
      status: 201,
      success: true,
      message: 'Atomic checkout completed successfully inside $transaction block',
      data: order
    });
  } catch (err: any) {
    // Graceful transaction rollback response
    res.status(400).json({
      status: 400,
      success: false,
      error: 'Checkout Transaction Aborted & Rolled Back',
      message: err.message
    });
  }
}

export async function getUserOrders(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseInt(req.params.userId, 10);
    const orders = await eCommerceService.getUserOrders(userId);
    res.status(200).json({ status: 200, success: true, count: orders.length, data: orders });
  } catch (err: any) {
    res.status(500).json({ status: 500, success: false, error: err.message });
  }
}
