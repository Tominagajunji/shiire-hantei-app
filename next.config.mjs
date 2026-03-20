
'use client'
import { useState } from 'react'

export default function Page(){
  const [price,setPrice]=useState('')
  const [sell,setSell]=useState('')
  const profit = sell && price ? sell - price - (sell*0.1) - 800 : 0

  let result = 'スルー'
  if(profit>=3000) result='買い'
  else if(profit>=1500) result='条件付き買い'

  return (
    <div>
      <h1>仕入れ判定アプリ</h1>
      <div>
        <p>仕入れ価格</p>
        <input value={price} onChange={e=>setPrice(Number(e.target.value))}/>
      </div>
      <div>
        <p>想定売価</p>
        <input value={sell} onChange={e=>setSell(Number(e.target.value))}/>
      </div>
      <h2>粗利: {profit}円</h2>
      <h2>判定: {result}</h2>
    </div>
  )
}
