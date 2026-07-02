
const getInitialCart = () => {

    const storedCart = localStorage.getItem("cart")
    
    return storedCart ? JSON.parse(storedCart) : [];
}

const handleCart = (state = getInitialCart() , action)=>{
    console.log(action);
    const product = action.payload;
    let updateCart;
    switch(action.type){
        case "ADDITEM" : 
            const exist = state.find((x) => x.id === product.id)
            if(exist){
               updateCart =  state.map((x) => 
                x.id === product.id ? {...x , qty : x.qty + 1} : x
            );
                
            }
            else{
                updateCart = [...state , {...product , qty : 1}]
            }
            localStorage.setItem("cart" , JSON.stringify(updateCart))
            return updateCart
        case "DELITEM" : 
        const exist2 = state.find((x) => x.id === product.id)
        if(exist2.qty === 1){
            updateCart = state.filter((x) => x.id !== exist2.id)
        }
        else{
            updateCart = state.map((x) => {
                return x.id === product.id ? {...x , qty : x.qty - 1} : x
            })
        }
        localStorage.setItem("cart" , JSON.stringify(updateCart))
        return updateCart
        default : return state
    }
}

export default handleCart;

