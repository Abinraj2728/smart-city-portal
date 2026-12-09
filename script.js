const categories = ["Road Maintenance","Waste Management","Water Supply","Street Lighting","Public Transport"];
let serviceList = [...categories];
const serviceCharges = [25,40,15,30,20];
let issues = [];
const $ = id => document.getElementById(id);
const show = (id, value) => { $(id).textContent = value; };
const money = n => "€" + Number(n).toFixed(2);

function reverseComplaint(){show("reverseOutput",$("reverseInput").value.split("").reverse().join("")); }
function extractChars(){const s=$("charInput").value;show("charOutput",s.length>=2?`First: ${s[0]} | Second: ${s[1]} | Last: ${s[s.length-1]}`:"Enter at least two characters.");}
function findLongest(){const words=$("longestInput").value.match(/[A-Za-z0-9'-]+/g)||[];show("longestOutput",words.length?`Longest word: ${words.reduce((a,b)=>b.length>a.length?b:a,"")} (${Math.max(...words.map(w=>w.length))} characters)`:"Please enter a complaint.");}
function uppercaseComplaint(){show("upperOutput",$("upperInput").value.toUpperCase());}
function replaceWord(){const text=$("replaceText").value, old=$("oldWord").value, fresh=$("newWord").value;if(!old){show("replaceOutput","Enter the word you want to replace.");return;}show("replaceOutput",text.replace(new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),"i"),fresh));}
function countText(){const s=$("countInput").value;const words=s.trim()?s.trim().split(/\s+/).length:0;const spaces=(s.match(/ /g)||[]).length;const special=(s.match(/[^A-Za-z0-9\s]/g)||[]).length;show("countOutput",`Words: ${words} | Spaces: ${spaces} | Special characters: ${special}`);}
function showCategories(){show("categoriesOutput",categories.map((x,i)=>`${i+1}. ${x}`).join(" • "));}
function secondCategory(){show("secondOutput",`Second category: ${categories[1]}`);}
function createIssues(){issues=[];for(let i=0;i<3;i++){const value=prompt(`Enter reported issue ${i+1} of 3 (Cancel to finish):`);if(value===null)break;if(value.trim())issues.push(value.trim());}show("issuesOutput",issues.length?`Issues: ${issues.join(", ")} | Final element: ${issues[issues.length-1]}`:"No issues were entered.");}
function findCategoryIndex(){const selected=$("indexCategory").value;show("indexOutput",`Index of ${selected}: ${categories.indexOf(selected)} (array index starts at 0).`);}
function increaseCharges(){show("chargesOutput",serviceCharges.map(c=>money(c*1.1)).join(" • "));}
function sortCharges(){show("sortOutput",[...serviceCharges].sort((a,b)=>a-b).map(money).join(" • "));}
function removeService(){const copy=[...serviceList];const removed=copy.splice(4,1);serviceList=copy;show("removeOutput",`Removed: ${removed.join("")}. Remaining: ${serviceList.join(", ")}`);}
function replaceService(){const copy=[...categories];const old=copy.splice(4,1,"Cycling Infrastructure");serviceList=copy;show("replaceServiceOutput",`Replaced ${old[0]} with Cycling Infrastructure. New list: ${copy.join(", ")}`);}
function calculate(op){const a=Number($("calcA").value),b=Number($("calcB").value);if($("calcA").value===""||$("calcB").value===""){show("calcOutput","Enter both numbers.");return;}if(op==="/"&&b===0){show("calcOutput","Cannot divide by zero.");return;}const result={"+":a+b,"-":a-b,"*":a*b,"/":a/b}[op];show("calcOutput",`Result: ${result}`);}
function totalThree(){const vals=["cost1","cost2","cost3"].map(id=>Number($(id).value));show("totalOutput",`Total cost of three services: ${money(vals.reduce((a,b)=>a+b,0))}`);}
function calculateTax(){const charge=Number($("taxCharge").value),rate=Number($("taxRate").value);if(charge<0||rate<0){show("taxOutput","Values cannot be negative.");return;}const tax=charge*rate/100;show("taxOutput",`Tax: ${money(tax)} | Total including tax: ${money(charge+tax)}`);}
function checkPalindrome(){const s=$("palindromeInput").value.trim();if(!s){show("palindromeOutput","Enter a reference number.");return;}show("palindromeOutput",s===s.split("").reverse().join("")?`${s} is a palindrome.`:`${s} is not a palindrome.`);}
function countRequests(){const total=["req1","req2","req3"].reduce((sum,id)=>sum+Math.max(0,Number($(id).value)||0),0);show("requestsOutput",`Total service requests: ${total}`);}
function citizenReference(){const value=prompt("Enter a citizen reference number (exactly 10 digits):");if(value===null)return;show("citizenRefOutput",/^\\d{10}$/.test(value)?`Valid citizen reference: ${value}`:"Invalid. The reference must contain exactly 10 numeric digits.");}
function mixedInputs(){const a=$("mixedA").value,b=$("mixedB").value;const numericA=a.trim()!==""&&Number.isFinite(Number(a)),numericB=b.trim()!==""&&Number.isFinite(Number(b));if(numericA&&numericB)show("mixedOutput",`Both inputs are numeric. Addition: ${Number(a)+Number(b)} | Multiplication: ${Number(a)*Number(b)}`);else show("mixedOutput",`At least one input is text. Concatenation: ${a+b}`);}
function validateNumericRef(){const v=$("numericRef").value.trim();show("numericRefOutput",/^\\d+$/.test(v)?"Valid: reference contains numbers only.":"Invalid: enter digits only (0–9).");}
function validateAge(){const age=Number($("ageInput").value);show("ageOutput",$("ageInput").value!==""&&Number.isFinite(age)&&age>=18?"Eligible: citizen can register.":"Not eligible: registration requires an age of at least 18.");}
function renderTable(){const tbody=$("complaintTable");tbody.innerHTML="";if(!requests.length){tbody.innerHTML='<tr><td colspan="4" class="empty">No requests submitted yet.</td></tr>';return;}requests.forEach(r=>{const tr=document.createElement("tr");[r.name,r.complaint,r.category,r.date].forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.appendChild(td);});tbody.appendChild(tr);});}
let requests=[];
$("submissionDate").value=new Date().toISOString().slice(0,10);
$("request-form").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const request={name:$("citizenName").value.trim(),email:$("citizenEmail").value.trim(),mobile:$("citizenMobile").value.trim(),category:$("serviceCategory").value,complaint:$("complaintDescription").value.trim(),date:$("submissionDate").value};requests.push(request);renderTable();$("formMessage").textContent="✓ Service request submitted successfully!";$("formMessage").className="form-message success";show("resetOutput",`Success! ${requests.length} request(s) currently displayed in the table.`);});
$("request-form").addEventListener("reset",()=>{setTimeout(()=>{requests=[];renderTable();$("formMessage").textContent="Form and displayed complaint results have been cleared."; $("formMessage").className="form-message";show("resetOutput","Results cleared. You can submit a new request.");},0);});
function showCitizenObject(){const citizen={name:"Alex Morgan",age:28,city:"Riga",contactNumber:"+371 2000 0000"};show("objectOutput",`Name: ${citizen.name} | Age: ${citizen.age} | City: ${citizen.city} | Contact: ${citizen.contactNumber}`);}
const sampleRequests=[{id:"SC-1001",citizen:"Alex Morgan",category:"Road Maintenance",issue:"Pothole on Brivibas Street",status:"In progress"},{id:"SC-1002",citizen:"Jamie Lee",category:"Waste Management",issue:"Missed household waste collection",status:"Received"},{id:"SC-1003",citizen:"Sam Taylor",category:"Street Lighting",issue:"Street lamp not working",status:"Under review"}];
function renderCards(){const area=$("requestCards");area.innerHTML="";sampleRequests.forEach(r=>{const card=document.createElement("article");card.className="request-card";card.title="Double-click to clear all request cards";const h=document.createElement("h4");h.textContent=r.id;card.appendChild(h);[r.citizen,r.category,r.issue,"Status: "+r.status].forEach(t=>{const p=document.createElement("p");p.textContent=t;card.appendChild(p);});card.addEventListener("dblclick",()=>{area.innerHTML="";show("doubleClickOutput",`Request card ${r.id} was double-clicked. The displayed card area has been cleared.`);});area.appendChild(card);});}
function restoreCards(){renderCards();show("doubleClickOutput","The three sample service request cards have been restored.");}
let seconds=0,timer=null;
function updateTimer(){const m=String(Math.floor(seconds/60)).padStart(2,"0"),s=String(seconds%60).padStart(2,"0");show("timerDisplay",`${m}:${s}`);}
function startTimer(){if(timer)return;timer=setInterval(()=>{seconds++;updateTimer();},1000);show("timerOutput","Timer is running.");}
function pauseTimer(){if(timer){clearInterval(timer);timer=null;}show("timerOutput","Timer paused.");}
function resetTimer(){if(timer){clearInterval(timer);timer=null;}seconds=0;updateTimer();show("timerOutput","Timer reset to 00:00.");}
const taskNav=$("taskNav");for(let i=1;i<=30;i++){const a=document.createElement("a");a.href=`#task${i}`;a.textContent=String(i).padStart(2,"0");a.setAttribute("aria-label",`Go to task ${i}`);taskNav.appendChild(a);}
const sections=[...document.querySelectorAll(".task-card")];const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll(".task-nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}}),{rootMargin:"-20% 0px -70% 0px"});sections.forEach(s=>observer.observe(s));
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
renderCards();updateTimer();