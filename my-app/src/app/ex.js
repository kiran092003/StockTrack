obj={
    phnno:9213123123,
    name:'kiran',
    age:21
}
//for in
for(const x in obj){
    console.log(x,obj[x]);
}
 
newObj=[{
    name:"abc",
    age:1,
    phoneNo :374893984
},
{
    name:"efg",
    age:2,
    phoneNo :374893984
},
{
    name:"dafajs",
    age:1,
    phoneNo :374893984
},
{
    name:"asfdasfd",
    age:2,
    phoneNo :374893984
}
 
]


// //forOf
var output={};
 
for (const a of newObj) {
    if (output[a.age]) {
        output[a.age].push(a.name);
    } else {
        output[a.age] = [a.name];
    }
    // console.log(a);
}
 
console.log(output);

var obj3=[
    {
        a:'hello',
        b:3
    },
    {
        a:'hi',
        b:4
    }
];

for(let x of obj3){
    console.log(x.a,x.b);
}

console.log(obj3);