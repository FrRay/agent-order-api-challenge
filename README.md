# agent-order-api-challenge

一个故意写得很脆的订单创建 API，用于 AI Agent 对比实验。

## Quick Start

```bash
npm install
npm test          # 初始只有 1 个 happy path 测试通过
npm run test:judge  # 完整评测（初始全部失败）
```

## 任务

见 [AGENT_TASK.md](./AGENT_TASK.md)

## 接口

```
POST /orders
Content-Type: application/json

{
  "userId": "u_123",
  "sku": "sku_iphone_case",
  "quantity": 2
}
```

## 可用 SKU

| SKU | Name | Stock |
| --- | --- | --- |
| sku_iphone_case | iPhone Case | 5 |
| sku_usb_cable | USB-C Cable | 100 |
| sku_keyboard | Mechanical Keyboard | 2 |
