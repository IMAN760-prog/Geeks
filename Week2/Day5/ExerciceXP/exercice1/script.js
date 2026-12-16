const people = ["Greg","Mary","Devon","James"];
people.shift();
people[2]="Jason";
people.push("Imane");
console.log(people.indexOf("Mary"));
 const newPepeole = people.slice(1,3);
 console.log(people.indexOf("Foo"));//It doesn't exist in the array.
 for (let i = 0; i <people.length ; i++) {
    console.log(people[i]);

 }
  for (let i = 0; i <people.length ; i++) {
    console.log(people[i]);
    if (people[i]==="Devon");{
        break;
    }

 }

 