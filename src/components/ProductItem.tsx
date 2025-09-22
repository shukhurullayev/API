import{ type FC } from 'react';
import { Button, Card } from 'antd';
import type { ProductsType } from '../pages/Products';
import { DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons';
const { Meta } = Card;

const ProductItem:FC<{item:ProductsType}> = ({item}) => (
  <Card
    hoverable
    style={{ width: 300 }}
    cover={<img className='w-[300px] h-[220px] object-contain' alt="Product img" src={item.image} />}
  >
    <Meta title={item.title} description={<p className='line-clamp-3'>{item.description}</p>} />
    <div className="mt-3 flex justify-between">

    <Button className='mt-3 w-[50%] bg-yellow-700' size='large' type='primary' icon={<ShoppingCartOutlined/>}></Button>
    <Button className="mt-3 w-[50%] bg-red-700" size='large' type='primary' icon={<DeleteOutlined/>}></Button>
    </div>
  </Card>
);

export default ProductItem;