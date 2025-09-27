function start(){
   let h1 = String(document.getElementById('center').value);
   let h2 = String(document.getElementById('left1').value);
   let h3 = String(document.getElementById('left2').value);
   let h4 = String(document.getElementById('left3').value);
   let h5 = String(document.getElementById('left4').value);
   let h6 = String(document.getElementById('left5').value);
   let h7 = String(document.getElementById('right1').value);
   let h8 = String(document.getElementById('right2').value);
   let h9 = String(document.getElementById('right3').value);
   let h10 = String(document.getElementById('right4').value);
   let h11 = String(document.getElementById('right5').value);
   

   let result = 0;
   let score;

   if(h1 == 'Yerevan'){
      result += 2
      // result = result + 2
      document.getElementById('center').style.background = "green";
   }else {
      document.getElementById('center').style.background = "red";
   }


   if(h2 == 'Brazil'){
      result += 2
      // result = result + 2
      document.getElementById('left1').style.background = "green";
   }else {
      document.getElementById('left1').style.background = "red";
   }



   if(h3 == 'Pekin'){
      result += 2
      // result = result + 2
      document.getElementById('left2').style.background = "green";
   }else {
      document.getElementById('left2').style.background = "red";
   }

   if(h4 == 'Berlin'){
      result += 2
      // result = result + 2
      document.getElementById('left3').style.background = "green";
   }else {
      document.getElementById('left3').style.background = "red";
   }

   if(h5 == 'Rome'){
      result += 2
      // result = result + 2
      document.getElementById('left4').style.background = "green";
   }else {
      document.getElementById('left4').style.background = "red";
   }

   if(h6 == 'Madrid'){
      result += 2
      // result = result + 2
      document.getElementById('left5').style.background = "green";
   }else {
      document.getElementById('left5').style.background = "red";
   }

   if(h7 == 'Lisbon'){
      result += 2
      // result = result + 2
      document.getElementById('right1').style.background = "green";
   }else {
      document.getElementById('right1').style.background = "red";
   }

   if(h8 == 'Buenos Aires'){
      result += 2
      // result = result + 2
      document.getElementById('right2').style.background = "green";
   }else {
      document.getElementById('right2').style.background = "red";
   }

   if(h9 == 'Paris'){
      result += 2
      // result = result + 2
      document.getElementById('right3').style.background = "green";
   }else {
      document.getElementById('right3').style.background = "red";
   }

   if(h10 == 'Oslo'){
      result += 2
      // result = result + 2
      document.getElementById('right4').style.background = "green";
   }else {
      document.getElementById('right4').style.background = "red";
   }

   if(h11 == 'Vashington'){
      result += 2
      // result = result + 2
      document.getElementById('right5').style.background = "green";
   }else {
      document.getElementById('right5').style.background = "red";
   }

   if(result < 8){
      score = 'anbavarar';
      document.getElementById('result').style.color = "red";
      document.getElementById('score').style.color = "red";
   }

   if(result >= 8 && result < 15){
      score = 'bavarar';
      document.getElementById('result').style.color = "yellow";
      document.getElementById('score').style.color = "yellow";
   }

   if(result >= 15 && result < 18){
      score = 'lav';
      document.getElementById('result').style.color = "aqua";
      document.getElementById('score').style.color = "aqua";
   }

   if(result >= 18){
      score = 'gerazanc';
      document.getElementById('result').style.color = "green";
      document.getElementById('score').style.color = "green";
   }

   document.getElementById('result').innerHTML = result;
   document.getElementById('score').innerHTML = score;
}