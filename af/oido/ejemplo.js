[
{n:'chorro60',T:5,ini:S=>{const a=S.agua(null,{metal:true});return ()=>a.set({Q:60,v:2,k:.9})}},
{n:'chorro20',T:5,ini:S=>{const a=S.agua(null,{metal:true});return ()=>a.set({Q:20,v:1.5,k:.9})}},
{n:'chorro60m0',T:5,ini:S=>{const a=S.agua(null,{metal:true,m1:0,m2:0});return ()=>a.set({Q:60,v:2,k:.9})}},
{n:'chorro60m12',T:5,ini:S=>{const a=S.agua(null,{metal:true,m1:12,m2:8});return ()=>a.set({Q:60,v:2,k:.9})}},
{n:'chorro300',T:5,ini:S=>{const a=S.agua(null,{metal:true});return ()=>a.set({Q:300,v:2.2,k:.9})}},
{n:'llena',T:6,ini:S=>{const a=S.agua(null);return t=>a.set({Q:140,v:2,L:.30-.04*t,a:.09,k:.95})}},
{n:'vaso',T:6,ini:S=>{const a=S.agua(null);return t=>a.set({Q:50,v:1.6,L:.10-.012*t,a:.05,k:1})}},
{n:'hilo',T:5,ini:S=>{const a=S.agua(null);return ()=>a.set({Q:3,v:1.6,k:1.2})}}
]
