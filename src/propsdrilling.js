function Product(){
     const a={
          name:"Shruthi",
          age:21
     }
     return(
          <>
          <h1>Main Product Component</h1>
          <Product1 a={a}/>
          </>
     )
}

function Product1({a}){
     return(
          <>
          <h1>Product 1</h1>
          <Product2 a={a} />
          </>
     )
}
function Product2({a}){
     return(
          <>
          <h1>Product 2</h1>
          <Product3 a={a} />
          </>
     )
}
function Product3({a}){
     return(
          <>
          <h1>Product 3</h1>
          <h1>hello iam {a.name} and iam {a.age} years old</h1>
          </>
     )
}
export default Product