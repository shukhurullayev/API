import { Button, Input } from "antd"
import axios from "axios"
import { useEffect, useState, type ChangeEvent } from "react"
import ProductItem from "../components/ProductItem"


export interface ProductsType {
  id:number,
  title:string,
  price:number,
  description:string,
  category:string,
  image:string,
  rating: {
    rate:number,
    count: number
  }
}

const Products = () => {
  const [products,setProducts] = useState<ProductsType[]>([])
  const [refresh,setRefresh] = useState<boolean>(false)

  function handleSearchProduct(e:ChangeEvent<HTMLInputElement>){
    if(!e.target.value) setRefresh(!refresh)
    const filterList = products.filter(item => item.title.toLocaleLowerCase().includes(e.target.value.toLocaleLowerCase()))
    setProducts(filterList)
  }

useEffect(() => {
  axios.get("https://fakestoreapi.com/products").then(res => {
    setProducts(res.data)
  })
},[refresh])

  return (
    <div className="p-5">
<h1 className="font-black text-[25px] ">Products</h1>

<div className="flex items-center justify-between mb-5">
<h2 className="font-bold text-[25px]"></h2>
<Button htmlType="button" size="large" type="primary">Creative</Button>
</div>


      <Input onChange={handleSearchProduct} allowClear className="!W-[300px]" size="large" placeholder="Search..." />

      <div className="flex items-center justify-between gap-5 flex-wrap mt-10">
        {products.map(item => <ProductItem key={item.id} item={item}/>)}
      </div>
    </div>
  )
}

export default Products