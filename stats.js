function calculateStats(applications){
 const total=applications.length;
 const byStatus=applications.reduce((s,a)=>{s[a.status]=(s[a.status]||0)+1; return s;},{});
 const interviews=applications.filter(a=>["OA","Interview","Final Round","Offer"].includes(a.status)).length;
 const offers=applications.filter(a=>a.status==="Offer").length;
 const rejected=applications.filter(a=>a.status==="Rejected").length;
 const remoteCount=applications.filter(a=>a.locationType==="Remote").length;
 const interviewRate=total===0?0:Math.round((interviews/total)*100);
 const offerRate=total===0?0:Math.round((offers/total)*100);
 const upcomingFollowUps=applications.filter(a=>a.followUpDate).sort((a,b)=>new Date(a.followUpDate)-new Date(b.followUpDate)).slice(0,5);
 return {total,byStatus,interviews,offers,rejected,remoteCount,interviewRate,offerRate,upcomingFollowUps};
}
module.exports={calculateStats};
