"use strict";
let QA=[];
let r;
let miss=[];
initQA();
document.getElementById("start").addEventListener("click",()=>{
	document.getElementById("start").classList.add("none");
	document.getElementById("quizSection").classList.remove("none");
	document.getElementById("overview").classList.add("none");
	newGame();
})
document.getElementById("overview").addEventListener("click",()=>{
	let html="";
	for(let i=0; i<QA.length; i++){
		html+=`<tr><td>${QA[i][0]}</td><td>${QA[i][1]}</td></tr>`;
	}
	document.getElementById("overviewTable").innerHTML=html;
	document.getElementById("overview").classList.add("none");
	document.getElementById("start").classList.add("none");
	document.getElementById("searchSection").classList.remove("none");
})
document.getElementById("searchText").addEventListener("input",()=>{
	let pattern=searchText.value;
	let html="";
	if(pattern.length>0){
		for(let i=0; i<QA.length; i++){
			if(QA[i][0].match(pattern)!=null || QA[i][1].match(pattern)!=null){
				html+=`<tr><td>${QA[i][0]}</td><td>${QA[i][1]}</td></tr>`;
			}
		}
	}
	document.getElementById("searchResult").innerHTML=html;
})
function newGame(){
	let qLen=QA.length;
	let numbers=[];
	for(let i=0; i<qLen; i++){
		numbers.push(i);
	}
	document.getElementById("userAns").classList.remove("none");
	document.getElementById("ansBtn").classList.remove("none");
	document.getElementById("misstable").classList.add("none");
	newQuestion()
}
function newQuestion(){
	document.getElementById("incorrect").textContent="";
	if(QA.length>0){
		r=Math.floor(Math.random()*QA.length);
		document.getElementById("question").textContent=QA[r][0];
		document.getElementById("userAns").value="";
		document.getElementById("userAns").focus();
	}else{
		document.getElementById("userAns").classList.add("none");
		document.getElementById("ansBtn").classList.add("none");
		document.getElementById("question").textContent="よくできました:D";
		if(miss.length>0){
			document.getElementById("question").textContent="お疲れさまでした！";
			let html="";
			for(let i=0; i<miss.length; i++){
				html+=`<tr><td>${miss[i][0]}</td><td>${miss[i][1]}</td></tr>`;
			}
			document.getElementById("misstable").innerHTML=html;
			document.getElementById("review").classList.remove("none");
			document.getElementById("misstable").classList.remove("none");
			// document.getElementById("review").focus();
		}
	}
}
document.getElementById("ansBtn").addEventListener("click",()=>{
	answer();
})
document.addEventListener("keydown",(e)=>{
	if(e.key=="Enter"){
		if(document.activeElement==document.getElementById("userAns")){
			answer();
		}
	}
})
function answer(){
	if(userAns.value==QA[r][1]){
	console.log("正解");
	QA.splice(r,1);
	newQuestion();
}else{
	console.log("不正解");
	console.log(`正解は${QA[r][1]}`);
	document.getElementById("incorrect").textContent="もういっかい！";
	document.getElementById("userAns").focus();
	if(miss.indexOf(QA[r])==-1){
		miss.push(QA[r]);
	}
}
};
document.getElementById("review").addEventListener("click",()=>{
	document.getElementById("review").classList.add("none");
	QA=miss;
	miss=[];
	newGame();
})