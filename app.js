const parent = React.createElement("div", {id : "parent"},[
    React.createElement("div", {id :"child"},[
        React.createElement("h1",{},"i am a heading of h1 tag"),
        React.createElement("h2",{},"i am a heading of h2 tag"),
    ],[
        React.createElement("div",{id:"child2"},[
            React.createElement("h1",{},"i am h1 tag of sibling"),
            React.createElement("h2",{},"i am h2 tag of sibling") 
        ])
      
    ])
])

console.log(parent)

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(parent)