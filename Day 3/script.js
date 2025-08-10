// class Sequance{
//    #list=[]
//    constructor(start,end,step){
//     this.start=start
//     this.end=end
//     this.step=step
//     for(var i=this.start;i<=this.end;i+=this.step ){
//         this.#list.push(i)
//     }
//    } 
   
//    getDistance()
//    {  
//     return this.#list  
// }    

//     add(num)
//     {
//         if(num==(this.step + this.#list[this.#list.length-1]))
//         {
//         this.#list.push(num)
//         }
//         else{
//             console.log("Error")
//         }
//     }
    
//     del()
//     {
//        this.#list.pop() 
//     }
// }


// var l1= new Sequance(1,10,2)

// console.log(l1.getDistance())
// l1.add(11)
// l1.del()






class Books{
    #stock=0
    constructor(title,author,price)
    {
        this.title=title
        this.author=author
        this.price=price
    }

    getStock(){
        return this.#stock
        
    }

    addstock(q){
        this.#stock+= q
    }
    sell(s)
    {
        if(s<=this.#stock){

            this.#stock-= s
        }
        else{
            alert("Error")
        }
    }

    getInfo(){
        console.log(" details of John Snow book")
    }




}

let b1=new Books("John snow","L.K",50)
let b2=new Books("snow","L.K",40)
b1.addstock(2)
b1.sell(10)
// console.log(b1.getStock())
b1.getInfo()


class EBook extends Books{
    constructor(filesize,format,title,author,price)
    {
        super(title,author,price)
        this.filesize=filesize
        this.format=format
    }
}






class AudioBook extends Books{
    constructor(hours,addduration,title,author,price){
        super(title,author,price)
        this.hours=hours
        this.addduration=addduration
    }
}



class Bookstore{
    constructor(){
        this.books=[]
    }


    addBooks(x)
    {
        this.books.push(x)
    }
    removeBytitle(y)
    {
    for(var i=0;i<this.books.length;i++)
    {
        if(this.books[i]){

        }
    }
    }


}
let bs1= new Bookstore()
let bs2= new Bookstore()

bs1.addBooks(b1)












