import { useEffect, useState } from "react";
import { createContext } from "react";

export const CartContext = createContext()
const CART_STORAGE_KEY = "mini-shop-cart"

export function CartProvider({children}){
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY)
            const parsedCart = savedCart ? JSON.parse(savedCart) : []
            return Array.isArray(parsedCart) ? parsedCart : []
        } catch {
            return []
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
        } catch (error) {
            console.error("Could not save cart to localStorage:", error)
        }
    }, [cart])

const addToCart = (product) => {
    setCart(prevCart => {
        const existingProduct = prevCart.find(
            item => item.id === product.id
        )

        if (existingProduct) {
            return prevCart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        }

        return [...prevCart, { ...product, quantity: 1 }]
    })
}

const reduceQuantity = (product) => {
    setCart(prevCart => {
        const productToReduce = prevCart.find(
            item => item.id === product.id
        )

        if (productToReduce) {
            if(productToReduce.quantity > 1) {
                return prevCart.map(item => item.id === product.id ? {...item, quantity: item.quantity -1 } : item)
            }
            if(productToReduce.quantity <= 1) {
                return prevCart.filter(item => item.id !== product.id)
            }
        }
        return prevCart
    })
}

const removeFromCart = (product) => {
    setCart(prevCart => prevCart.filter(item => item.id !== product.id))
}

    return(
        <CartContext.Provider value={{cart, addToCart, reduceQuantity, removeFromCart}}>
            {children}
        </CartContext.Provider>
    )
}

