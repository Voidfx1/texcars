
import {createSlice} from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const CartSlice = createSlice({
    name: 'cart',
    initialState: JSON.parse(localStorage.getItem('textcars_cart')) || [],
    reducers: {
        addToCart: (state, action) => {
            // the "state" represents all the previous items in the cart
            // the "action.payload" represents the new item being added to the cart
            const findProduct = state.find(item => item.id === action.payload.id)
            if (findProduct) {
                toast.error( 'This Product already in your cart', {id: '123'
                })
            } else {
                state.push(action.payload)
                toast.success( 'New Product added to cart', {id: '123'
                })
                localStorage.setItem('textcars_cart', JSON.stringify(state))
            }
        },
        changeCartQuantity: (state, action) => {
            // higher order functions: is a function that takes another function as an argument or returns a function as a result
            state.forEach((item, i) => {
                if (item.id === action.payload.id) {
                    state[i].quantity = action.payload.quantity
                }
            })
            localStorage.setItem('textcars_cart', JSON.stringify(state))
        },
        removeFromCart: (state, action) => {
             state.forEach((item, i) => {
                if (item.id === action.payload.id) {
                    state.splice(i, 1)
                }
            })
            toast.error('Product removed from cart', {id: '123'})
            localStorage.setItem('textcars_cart', JSON.stringify(state))
        }
    }
})

export const { addToCart, changeCartQuantity, removeFromCart } = CartSlice.actions
export default CartSlice.reducer