import { products } from "./data.js";
import {customers} from "./data.js"

function getDiscountRate(tier){
    switch(tier.tier){
        case "gold":
            return 0.10.toFixed(2);
        case "silver":
            return 0.05;
        case "bronze":
            return 0;
        default:
            return 0;
    }
}

function stockLabel(stock){

    if(stock.stock === 0){
        return "Out of stock";
    }
    else if(stock.stock > 0 && stock.stock < 6){
        return "Low stock";
    }
    else if(stock.stock >= 6 && stock.stock <= 20){
        return "In stock";
    }
    else{
        return "Plenty";
    }
}

function countInStock(list){

    for(let i = 0; i < list.length; i++){
        if(list[i].stock > 0)
          console.log(list[i]);  
    }
    return true;
}

function findFirstOutOfStock(list){
    let count = 0;
    for(let i = 0; i < list.length; i++){
        if(products[i].stock === 0 || products[i].stock === null ){
            count = i;
            break;
        }
    } 
    return products[count];

} 

function printNamesExcept(list, category){

    for(let i = 0; i < list.length; i++){
        if(list[i].category === category){
            continue;
        }
        console.log(list[i]);
    }
    return true;
}

