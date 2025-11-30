|============================|
|            1               |
|============================|

|============================|
|            2               |
|============================|
ال hoisting بيبقي لل var و ليه علاقة بال scope ان ينفع تعمل Access علي ال variable من نوع var قبل ما تعرفة 
لان كدة كدة ال js بتعمل declare للمتغير في اول الصفحة وده برضة في اي scope ماعدا ال function هيعمل declare لاول ال function بس
 بس خلي بالك ان لو طبعتة قبل ال Assign هيديك undefined لان لسة ماديتوش قيمة يعني قيمتة مش موجودة ف undefined مش null
let x ; // Declaration
let y ; // Declaration

console.log(x); // undefined
console.log(y); // undefined

x = 10; // Assign
{
    y = 20; // Assign
}

console.log(x); // 10
console.log(y); // 20

function test() {
    let z ; // Declaration
    console.log(z); // undefined

    z = 30; // Assign
    console.log(z); // 30
}
test();
|============================|
|            3               |
|============================|
==  المساواة في القيمة
=== المساواة في القيمة و النوع
|============================|
|            4               |
|============================|

|============================|
|            5               |
|============================|
ال Conversion : عبارة عن تحويل ال Types للمتغير او القيمة اذا كان String , number , Boolean ، بيتم يدويا
let x = 5 ;

console.log(String(x) ); // '5' => string
console.log(typeof String(x)  ); // '5' => string

console.log( Number(x)  ); //  5 => number
console.log(typeof Number(x));A

console.log( Boolean(x)  ); //  true => boolean
console.log(typeof Boolean(x));
ال Coercion : بتبقي تحويل تلقائي للنوع علي حسب المعادلة الحسابية 
اذا كانت جمع بين number و string ، هيعمل Concate ويضمهم علي بعض بس اذا كان رقمين او رقم و text 
5 + "5" = 55
5 + "mostafa" = "5mostafa"
لو اي معاملة حسابية غير الجمع ماينفعش يعمل Concate ، وحاجة زي ال  number و string مش هتنفع وهيديك الناتج Nan يعني not a number
5 - "mostafa" = Nan ;
لكن لو معاملة حسابية بين رقمين واحد number و التاني string ، هيعملها عادي جدا ك معاملة حسابية 
5 - "5" = 0
