"use strict";(()=>{var Be={1:{roots:[50,46,53,48],melody:[74,77,81,79,77,74,72,74,76,79,81,84,81,79,76,74],tempoMs:480},2:{roots:[45,48,50,43],melody:[76,81,79,76,74,72,76,79,81,84,83,81,79,76,74,72],tempoMs:450},3:{roots:[43,47,50,45],melody:[79,83,86,84,83,79,78,79,81,83,86,88,86,83,81,79],tempoMs:490},4:{roots:[52,48,50,47],melody:[76,79,83,81,79,76,74,76,78,79,83,86,83,81,79,76],tempoMs:470},5:{roots:[48,44,46,43],melody:[72,75,79,84,82,79,77,75,74,77,80,84,82,79,75,72],tempoMs:430},6:{roots:[53,50,48,46],melody:[77,81,84,86,84,81,79,77,74,77,81,82,81,79,77,74],tempoMs:500},7:{roots:[47,50,54,49],melody:[78,81,83,86,85,83,81,78,76,78,81,85,83,81,78,74],tempoMs:520},8:{roots:[50,53,55,57],melody:[74,78,81,86,85,81,79,78,76,79,83,86,88,86,81,74],tempoMs:460}};function Rt(e){return 440*2**((e-69)/12)}var Ke=class{constructor(){this.ctx=null;this.bgmBus=null;this.sfxBus=null;this.timer=null;this.beat=0;this.wing="1";this.musicEnabled=!0;this.sfxEnabled=!0;this.volume=.65}configure(t){this.musicEnabled=t.music,this.sfxEnabled=t.sfx,this.volume=Math.max(0,Math.min(1,t.volume)),t.wing&&t.wing!==this.wing&&(this.wing=t.wing,this.timer!==null&&this.restartLoop()),this.applyGains()}unlock(){typeof window>"u"||!window.AudioContext||(this.ctx||(this.ctx=new AudioContext,this.bgmBus=this.ctx.createGain(),this.sfxBus=this.ctx.createGain(),this.bgmBus.connect(this.ctx.destination),this.sfxBus.connect(this.ctx.destination),this.applyGains(),this.restartLoop()),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}))}applyGains(){if(!this.ctx||!this.bgmBus||!this.sfxBus)return;let t=this.ctx.currentTime;this.bgmBus.gain.setTargetAtTime(this.musicEnabled?this.volume*.55:0,t,.08),this.sfxBus.gain.setTargetAtTime(this.sfxEnabled?this.volume*.85:0,t,.03)}restartLoop(){this.timer!==null&&window.clearInterval(this.timer);let t=Be[this.wing]??Be[1];this.timer=window.setInterval(()=>this.tick(),t.tempoMs)}tone(t,s,a,d,x,h=.03,c=0){if(!this.ctx)return;let f=this.ctx.currentTime+c,b=this.ctx.createOscillator(),w=this.ctx.createGain();b.type=d,b.frequency.setValueAtTime(Rt(s),f),w.gain.setValueAtTime(1e-4,f),w.gain.linearRampToValueAtTime(x,f+h),w.gain.exponentialRampToValueAtTime(1e-4,f+a),b.connect(w).connect(t),b.start(f),b.stop(f+a+.02)}tick(){if(!this.ctx||!this.bgmBus||!this.musicEnabled||document.hidden||this.ctx.state!=="running")return;let t=Be[this.wing]??Be[1],s=this.beat%t.melody.length,a=t.roots[Math.floor(s/4)%t.roots.length],d=t.melody[s];s%4===0&&(this.tone(this.bgmBus,a-12,2.8,"triangle",.08,.45),this.tone(this.bgmBus,a,2.9,"sine",.035,.6),this.tone(this.bgmBus,a+7,2.9,"sine",.025,.7)),s%2===0&&this.tone(this.bgmBus,a+12,.9,"triangle",.028,.015),this.tone(this.bgmBus,d,1.4,"sine",.042,.012),this.tone(this.bgmBus,d+12,.55,"sine",.011,.008),this.beat++}play(t){if(this.unlock(),!(!this.ctx||!this.sfxBus||!this.sfxEnabled))switch(t){case"cast":this.tone(this.sfxBus,74,.28,"sine",.09,.01,0),this.tone(this.sfxBus,81,.35,"triangle",.07,.02,.06),this.tone(this.sfxBus,86,.45,"sine",.06,.02,.12);break;case"success":[74,78,81,86].forEach((s,a)=>this.tone(this.sfxBus,s,.55,"sine",.095,.01,a*.075));break;case"unlock":[62,69,74,78,86].forEach((s,a)=>this.tone(this.sfxBus,s,.9,"triangle",.08,.02,a*.09));break;case"shift":[72,76,80,84].forEach((s,a)=>this.tone(this.sfxBus,s,.5,"sawtooth",.032,.02,a*.07));break;case"error":this.tone(this.sfxBus,55,.22,"triangle",.08,.01,0),this.tone(this.sfxBus,51,.32,"sine",.07,.01,.09);break;case"gear":this.tone(this.sfxBus,64,.08,"square",.035,.005,0),this.tone(this.sfxBus,71,.1,"triangle",.04,.005,.05);break;case"page":this.tone(this.sfxBus,88,.07,"sine",.025,.005,0),this.tone(this.sfxBus,83,.09,"sine",.02,.005,.04);break}}},q=new Ke;var Ge=["1","2","3","4","5","6","7","8","A","B"],Ue={1:["G1.1","G1.3"],2:["2.1","2.6","E2"],3:["3.1","3.4","E3"],4:["4.1","4.5","E4"],5:["5.2","5.17","E5"],6:["6.1","6.2","E6"],7:["7.1","7.4","E7"],8:["G8.1"]};function qe(){return{version:1,lang:1,reader:1,free:!1,tips:!0,music:!0,sfx:!0,volume:.65,wing:"1",section:"1.1",warmupDone:[],demosRun:[],microsPassed:[],mastered:[],done:[],drafts:{},notes:{}}}function ae(e,t){let s=Ue[t];return!s||!s.length?!0:s.every(a=>e.mastered.includes(a))}function xe(e,t){if(e.free||t==="1"||t==="A"||t==="B")return!0;let s=Number(t);return!Number.isInteger(s)||s<2||s>8?!0:ae(e,String(s-1))}function Fe(e,t){return e.free?!0:e.demosRun.includes(t)&&e.microsPassed.includes(t)}function Je(e){return/^[2-7]\.\d+$/.test(e)}function lt(e){let t=e.toLowerCase();return t.includes("expected )")||t.includes("unexpected token")?"errParen":t.includes("unbound")?"errUnbound":t.includes("argument")||t.includes("arity")?"errArity":t.includes("expected a")||t.includes("division by zero")?"errType":t.includes("step limit")?"errLimit":"errGeneric"}function ct(e,t,s){let a=Object.keys(s).filter(Je),d=a.filter(E=>s[E].kind==="auto"),x=Object.keys(s).filter(E=>s[E].kind==="original"),h=["1","2","3","4","5","6","7","8"].filter(E=>ae(e,E)).length,c=t.sections.filter(E=>e.microsPassed.includes(E.id)).length,f=a.filter(E=>e.done.includes(E)).length,b=d.filter(E=>e.mastered.includes(E)).length,w=x.filter(E=>e.mastered.includes(E)).length;return{wingsCleared:h,wingsTotal:8,sectionsRead:c,sectionsTotal:t.sections.length,bookDone:f,bookTotal:a.length,autoMastered:b,autoTotal:d.length,originalsDone:w,originalsTotal:x.length}}function Se(e,t){if(!Array.isArray(e))return[];let s=new Set,a=[];for(let d of e)typeof d=="string"&&!s.has(d)&&(!t||t.has(d))&&(s.add(d),a.push(d));return a}function ot(e){if(!e||typeof e!="object"||Array.isArray(e))return{};let t={};for(let[s,a]of Object.entries(e))typeof a=="string"&&a.length<=6e4&&(t[s]=a);return t}function Ye(e,t,s){if(!e||typeof e!="object"||Array.isArray(e))throw Error("Save payload must be an object");let a=e;if(a.version!==void 0&&a.version!==1)throw Error("Unsupported save version");let d=qe(),x=new Set(Object.keys(s)),h=new Set(Object.entries(s).filter(([,$e])=>$e.kind!=="design").map(([$e])=>$e)),c=a.lang===0?0:1,f=a.reader===0?0:a.reader===2?2:1,b=typeof a.volume=="number"&&a.volume>=0&&a.volume<=1?a.volume:d.volume,w=typeof a.wing=="string"&&Ge.includes(a.wing)?a.wing:"1",E=typeof a.section=="string"&&t.has(a.section)?a.section:"1.1",D=Se(a.mastered,h),A=Se(a.done,x),ge=Array.from(new Set([...A,...D]));return{version:1,lang:c,reader:f,free:!!a.free,tips:a.tips===void 0?!0:!!a.tips,music:a.music===void 0?!0:!!a.music,sfx:a.sfx===void 0?!0:!!a.sfx,volume:b,wing:w,section:E,warmupDone:Se(a.warmupDone),demosRun:Se(a.demosRun,t),microsPassed:Se(a.microsPassed,t),mastered:D,done:ge,drafts:ot(a.drafts),notes:ot(a.notes)}}var Pt=`
(define (identity x) x)
(define (constantly x) (lambda args x))
(define (1+ x) (+ x 1))
(define (-1+ x) (- x 1))
(define (fold-right f init xs)
  (if (null? xs)
      init
      (f (car xs) (fold-right f init (cdr xs)))))
(define (append-map f xs)
  (apply append (map f xs)))
(define (remove pred xs)
  (filter (lambda (x) (not (pred x))) xs))
(define (lset-union eq? a b)
  (fold-left (lambda (acc x) (if (any (lambda (y) (eq? x y)) acc) acc (append acc (list x))))
             a b))
(define (lset<= eq? a b)
  (every (lambda (x) (any (lambda (y) (eq? x y)) b)) a))
(define (default-object? x) (eq? x 'default-object))
(define (stream-cdr s) (force (cdr s)))
`,be=`
;; Chapter 2: Combinators, Arity Metadata, Regexp DSL, Wrappers
(define (make-arity min-a max-a) (cons min-a max-a))
(define (arity-min a) (car a))
(define (arity-max a) (cdr a))
(define (restrict-arity proc nargs)
  (attach-metadata! proc 'arity (make-arity nargs nargs))
  proc)
(define (restrict-arity-range proc min-a max-a)
  (attach-metadata! proc 'arity (make-arity min-a max-a))
  proc)
(define (get-arity proc)
  (let ((m (get-metadata proc 'arity #f)))
    (if m
        (car m)
        (procedure-arity-min proc))))
(define (get-arity-range proc)
  (let ((m (get-metadata proc 'arity #f)))
    (if m
        m
        (make-arity (procedure-arity-min proc) (procedure-arity-max proc)))))

(define (compose f g)
  (define (the-composition . args)
    (f (apply g args)))
  (restrict-arity the-composition (get-arity g)))

(define (parallel-combine h f g)
  (define (the-combination . args)
    (h (apply f args) (apply g args)))
  (restrict-arity the-combination (get-arity f)))

(define (spread-combine h f g)
  (let ((n (get-arity f))
        (m (get-arity g)))
    (let ((t (+ n m)))
      (define (the-combination . args)
        (assert (= (length args) t) "Wrong argument count in spread-combine")
        (h (apply f (list-head args n))
           (apply g (list-tail args n))))
      (restrict-arity the-combination t))))

(define (discard-argument i)
  (lambda (f)
    (let ((m (+ (get-arity f) 1)))
      (define (the-combination . args)
        (assert (= (length args) m) "Wrong argument count in discard-argument")
        (apply f (append (list-head args i) (list-tail args (+ i 1)))))
      (restrict-arity the-combination m))))

(define (curry-argument i)
  (lambda args
    (lambda (f)
      (assert (= (length args) (- (get-arity f) 1)) "Wrong curried argument count")
      (lambda (x)
        (apply f (append (list-head args i) (cons x (list-tail args i))))))))

(define (permute-arguments . permspec)
  (lambda (f)
    (let ((n (length permspec)))
      (define (the-combination . args)
        (assert (= (length args) n) "Wrong argument count in permute-arguments")
        (apply f (map (lambda (i) (list-ref args i)) permspec)))
      (restrict-arity the-combination n))))

;; Regexp Combinator DSL (Section 2.2)
(define (r:dot) ".")
(define (r:bol) "^")
(define (r:eol) "$")
(define (r:quote s)
  (let loop ((i 0) (acc ""))
    (if (= i (string-length s))
        acc
        (let ((ch (string-ref s i)))
          (loop (+ i 1)
                (string-append acc
                  (if (string-contains ".^$*+?()[]{}\\\\|" ch)
                      (string-append "\\\\" ch)
                      ch)))))))
(define (r:char-from s) (string-append "[" s "]"))
(define (r:char-not-from s) (string-append "[^" s "]"))
(define (r:seq . exprs) (string-append "(?:" (string-join exprs "") ")"))
(define (r:alt . exprs) (string-append "(?:" (string-join exprs "|") ")"))
(define (r:repeat min-n max-n expr)
  (string-append "(?:" expr "){"
                 (number->string min-n) ","
                 (if max-n (number->string max-n) "") "}"))
(define (r:* expr) (r:repeat 0 #f expr))
(define (r:+ expr) (r:repeat 1 #f expr))

;; Wrappers & Unit Conversions (Section 2.3)
(define (gas-law-volume pressure temperature amount)
  (/ (* amount 8.314462618 temperature) pressure))
(define (make-unit-conversion forward inverse)
  (list 'unit-conversion forward inverse))
(define (unit-forward uc) (cadr uc))
(define (unit-inverse uc) (caddr uc))
(define (unit:invert uc)
  (make-unit-conversion (unit-inverse uc) (unit-forward uc)))
(define (unit:compose uc1 uc2)
  (make-unit-conversion
    (compose (unit-forward uc2) (unit-forward uc1))
    (compose (unit-inverse uc1) (unit-inverse uc2))))
(define (make-specialized-gas-law-volume p-conv t-conv v-conv)
  (lambda (p t n)
    ((unit-inverse v-conv)
     (gas-law-volume ((unit-forward p-conv) p)
                     ((unit-forward t-conv) t)
                     n))))
`,Re=`
;; Chapter 3: Generic Procedures, Dispatch Tries, Predicate Lattice, Automatic Differentiation
(define (make-arithmetic name domain bases get-const get-op)
  (list 'arithmetic name domain bases get-const get-op))
(define (arithmetic-name a) (cadr a))
(define (arithmetic-domain a) (caddr a))
(define (arithmetic-constant a name) ((list-ref a 4) name))
(define (arithmetic-operation a op) ((list-ref a 5) op))

(define numeric-arithmetic
  (make-arithmetic 'numeric number? '()
    (lambda (c) (case c ((zero) 0) ((one) 1) (else #f)))
    (lambda (op)
      (case op
        ((+) +) ((-) -) ((*) *) ((/) /)
        ((negate) (lambda (x) (- x)))
        ((invert) (lambda (x) (/ 1 x)))
        ((sin) sin) ((cos) cos) ((sqrt) sqrt)
        (else #f)))))

(define symbolic-arithmetic
  (make-arithmetic 'symbolic (lambda (x) (or (symbol? x) (pair? x))) '()
    (lambda (c) (case c ((zero) 0) ((one) 1) (else #f)))
    (lambda (op)
      (case op
        ((+ - * /) (lambda args (cons op args)))
        ((negate) (lambda (x) (list '- x)))
        ((sin cos sqrt) (lambda (x) (list op x)))
        (else #f)))))

;; Extensible Generic Procedures (Section 3.2)
(define (simple-generic-procedure name arity default-handler)
  (let ((rules '()))
    (define (dispatch . args)
      (let ((match (find (lambda (rule)
                           (and (= (length (car rule)) (length args))
                                (every (lambda (pair-pa) ((car pair-pa) (cdr pair-pa)))
                                       (map cons (car rule) args))))
                         rules)))
        (if match
            (apply (cdr match) args)
            (if default-handler
                (apply default-handler args)
                (error "No generic handler for" name args)))))
    (attach-metadata! dispatch 'generic-name name)
    (attach-metadata! dispatch 'add-handler!
      (lambda (preds handler)
        (set! rules (cons (cons preds handler) rules))
        'ok))
    (attach-metadata! dispatch 'get-rules (lambda () rules))
    dispatch))

(define (define-generic-procedure-handler generic preds handler)
  ((get-metadata generic 'add-handler! #f) preds handler))

;; Dispatch Trie (Section 3.4)
(define (make-trie) (list 'trie (make-equal-hash-table) #f))
(define (trie-children tr) (cadr tr))
(define (trie-value tr) (caddr tr))
(define (trie-set-value! tr v) (set-car! (cddr tr) v))
(define (trie-set! tr path val)
  (if (null? path)
      (begin (trie-set-value! tr val) tr)
      (let* ((k (car path))
             (children (trie-children tr))
             (child (hash-table/get children k #f)))
        (unless child
          (set! child (make-trie))
          (hash-table/put! children k child))
        (trie-set! child (cdr path) val)
        tr)))
(define (trie-get tr path)
  (if (null? path)
      (trie-value tr)
      (let ((child (hash-table/get (trie-children tr) (car path) #f)))
        (if child (trie-get child (cdr path)) #f))))

;; Predicate Relationships (Section 3.5)
(define *predicate-supers* (make-eq-hash-table))
(define (register-predicate! pred name)
  (attach-metadata! pred 'pred-name name)
  pred)
(define (set-predicate<=! sub sup)
  (let ((cur (hash-table/get *predicate-supers* sub '())))
    (hash-table/put! *predicate-supers* sub (cons sup cur))
    'ok))
(define (predicate<= sub sup)
  (or (eq? sub sup)
      (any (lambda (p) (predicate<= p sup))
           (hash-table/get *predicate-supers* sub '()))))

;; Dual-number Automatic Differentiation helper (Section 3.3)
(define (make-dual val deriv) (list 'dual val deriv))
(define (dual? x) (and (pair? x) (eq? (car x) 'dual)))
(define (dual-val x) (if (dual? x) (cadr x) x))
(define (dual-deriv x) (if (dual? x) (caddr x) 0))
(define (d+ a b) (make-dual (+ (dual-val a) (dual-val b)) (+ (dual-deriv a) (dual-deriv b))))
(define (d- a b) (make-dual (- (dual-val a) (dual-val b)) (- (dual-deriv a) (dual-deriv b))))
(define (d* a b)
  (make-dual (* (dual-val a) (dual-val b))
             (+ (* (dual-val a) (dual-deriv b)) (* (dual-deriv a) (dual-val b)))))
(define (d/ a b)
  (let ((av (dual-val a)) (ad (dual-deriv a)) (bv (dual-val b)) (bd (dual-deriv b)))
    (make-dual (/ av bv) (/ (- (* ad bv) (* av bd)) (* bv bv)))))
(define (deriv f) (lambda (x) (dual-deriv (f (make-dual x 1)))))
`,dt=`
;; Chapter 4: Pattern Matching, Term Rewriting, Unification
(define (match:var? pat)
  (and (pair? pat) (or (eq? (car pat) '?) (eq? (car pat) '??))))
(define (match:element? pat) (and (pair? pat) (eq? (car pat) '?)))
(define (match:segment? pat) (and (pair? pat) (eq? (car pat) '??)))
(define (match:var-name pat) (cadr pat))
(define (match:var-restriction pat) (if (> (length pat) 2) (caddr pat) #f))

(define (match:dict-lookup name dict)
  (let ((entry (assq name dict)))
    (if entry (cdr entry) #f)))
(define (match:dict-has? name dict) (if (assq name dict) #t #f))
(define (match:dict-extend name val dict) (cons (cons name val) dict))

(define (match-list pats data dict succeed)
  (cond
    ((null? pats) (if (null? data) (succeed dict) #f))
    ((match:segment? (car pats))
     (let ((name (match:var-name (car pats))))
       (if (match:dict-has? name dict)
           (let ((bound (match:dict-lookup name dict)))
             (let ((k (length bound)))
               (if (and (>= (length data) k) (equal? (list-head data k) bound))
                   (match-list (cdr pats) (list-tail data k) dict succeed)
                   #f)))
           (let loop ((k 0))
             (if (> k (length data))
                 #f
                 (or (match-list (cdr pats)
                                 (list-tail data k)
                                 (match:dict-extend name (list-head data k) dict)
                                 succeed)
                     (loop (+ k 1))))))))
    ((null? data) #f)
    (else
     (match-datum (car pats) (car data) dict
       (lambda (d2) (match-list (cdr pats) (cdr data) d2 succeed))))))

(define (match-datum pat data dict succeed)
  (cond
    ((match:element? pat)
     (let ((name (match:var-name pat))
           (pred (match:var-restriction pat)))
       (if (and pred (not (pred data)))
           #f
           (if (match:dict-has? name dict)
               (if (equal? (match:dict-lookup name dict) data) (succeed dict) #f)
               (succeed (match:dict-extend name data dict))))))
    ((pair? pat)
     (if (list? data)
         (match-list pat data dict succeed)
         #f))
    (else (if (equal? pat data) (succeed dict) #f))))

(define (match pat data)
  (match-datum pat data '() (lambda (d) d)))

(define (rule-apply rules expr)
  (let loop ((rs rules))
    (if (null? rs)
        expr
        (let* ((r (car rs))
               (pat (car r))
               (body (cdr r))
               (dict (match pat expr)))
          (if dict (body dict) (loop (cdr rs)))))))

(define (rule-simplifier rules)
  (define (simplify expr)
    (let ((sub (if (pair? expr) (map simplify expr) expr)))
      (let ((res (rule-apply rules sub)))
        (if (equal? res sub) res (simplify res)))))
  simplify)

;; Unification (Section 4.4)
(define (unify:var? x) (and (pair? x) (eq? (car x) '?)))
(define (unify:walk x subst)
  (if (unify:var? x)
      (let ((b (assoc x subst)))
        (if b (unify:walk (cdr b) subst) x))
      x))
(define (unify:occurs? var term subst)
  (let ((t (unify:walk term subst)))
    (cond
      ((equal? var t) #t)
      ((pair? t) (or (unify:occurs? var (car t) subst) (unify:occurs? var (cdr t) subst)))
      (else #f))))
(define (unify u v . opt-subst)
  (let* ((subst (if (null? opt-subst) '() (car opt-subst)))
         (a (unify:walk u subst))
         (b (unify:walk v subst)))
    (cond
      ((equal? a b) subst)
      ((unify:var? a) (if (unify:occurs? a b subst) #f (cons (cons a b) subst)))
      ((unify:var? b) (if (unify:occurs? b a subst) #f (cons (cons b a) subst)))
      ((and (pair? a) (pair? b))
       (let ((s1 (unify (car a) (car b) subst)))
         (if s1 (unify (cdr a) (cdr b) s1) #f)))
      (else #f))))
(define (unify:substitute term subst)
  (let ((t (unify:walk term subst)))
    (if (pair? t)
        (cons (unify:substitute (car t) subst) (unify:substitute (cdr t) subst))
        t)))
`,jt=`
;; Chapter 5: Generic Eval/Apply, Execution Procedures, Amb & Continuations
(define *amb-fail* (lambda () (error "amb tree exhausted")))
(define (amb-reset!)
  (set! *amb-fail* (lambda () (error "amb tree exhausted")))
  'ok)
(define (amb-choose choices)
  (let ((prev-fail *amb-fail*))
    (call/cc
      (lambda (sk)
        (let loop ((xs choices))
          (if (null? xs)
              (begin (set! *amb-fail* prev-fail) (prev-fail))
              (call/cc
                (lambda (fk)
                  (set! *amb-fail* (lambda () (fk 'next)))
                  (sk (car xs))))))
        (loop (cdr choices))))))
(define (amb . choices)
  (let ((prev-fail *amb-fail*))
    (call/cc
      (lambda (sk)
        (let loop ((xs choices))
          (if (null? xs)
              (begin (set! *amb-fail* prev-fail) (prev-fail))
              (let ((next-try
                      (call/cc
                        (lambda (fk)
                          (set! *amb-fail* (lambda () (fk 'next)))
                          (sk (car xs))))))
                (loop (cdr xs)))))))))
(define (require pred)
  (if (not pred) (*amb-fail*) 'ok))
(define (amb-collect thunk)
  (let ((results '())
        (saved *amb-fail*))
    (call/cc
      (lambda (done)
        (set! *amb-fail* (lambda () (set! *amb-fail* saved) (done (reverse results))))
        (let ((v (thunk)))
          (set! results (cons v results))
          (*amb-fail*))))))

;; Minimal generic eval/apply for Chapter 5 exercises
(define (make-mini-env bindings parent) (cons (list->alist bindings) parent))
(define (list->alist bs) (map (lambda (p) (cons (car p) (cdr p))) bs))
(define (mini-lookup name env)
  (if (null? env)
      (error "Unbound mini-eval variable" name)
      (let ((hit (assq name (car env))))
        (if hit (cdr hit) (mini-lookup name (cdr env))))))
(define (mini-eval expr env)
  (cond
    ((or (number? expr) (string? expr) (boolean? expr)) expr)
    ((symbol? expr) (mini-lookup expr env))
    ((eq? (car expr) 'quote) (cadr expr))
    ((eq? (car expr) 'if)
     (if (mini-eval (cadr expr) env) (mini-eval (caddr expr) env) (mini-eval (cadddr expr) env)))
    ((eq? (car expr) 'lambda) (list 'closure (cadr expr) (caddr expr) env))
    (else
     (let ((fn (mini-eval (car expr) env))
           (args (map (lambda (a) (mini-eval a env)) (cdr expr))))
       (if (procedure? fn)
           (apply fn args)
           (mini-eval (caddr fn) (cons (map cons (cadr fn) args) (cadddr fn))))))))
`,ut=`
;; Chapter 6: Layering, Units, and Provenance Support Sets
(define (make-layered-datum base . layer-alist)
  (list 'layered base (if (null? layer-alist) '() (car layer-alist))))
(define (layered-datum? x) (and (pair? x) (eq? (car x) 'layered)))
(define (base-value x) (if (layered-datum? x) (cadr x) x))
(define (layer-alist x) (if (layered-datum? x) (caddr x) '()))
(define (has-layer? x layer-name)
  (and (layered-datum? x) (if (assq layer-name (layer-alist x)) #t #f)))
(define (layer-value x layer-name . opt-default)
  (let ((hit (assq layer-name (layer-alist x))))
    (if hit (cdr hit) (if (null? opt-default) #f (car opt-default)))))
(define (with-layer x layer-name val)
  (let* ((base (base-value x))
         (rest (remove (lambda (p) (eq? (car p) layer-name)) (layer-alist x))))
    (make-layered-datum base (cons (cons layer-name val) rest))))
(define (merge-supports a b)
  (lset-union equal? (layer-value a 'support '()) (layer-value b 'support '())))
(define (layered+ a b)
  (let ((res (+ (base-value a) (base-value b)))
        (ua (layer-value a 'unit #f))
        (ub (layer-value b 'unit #f)))
    (if (and ua ub (not (equal? ua ub)))
        (error "Incompatible units in layered+" ua ub)
        (let ((d (make-layered-datum res (list (cons 'support (merge-supports a b))))))
          (if (or ua ub) (with-layer d 'unit (or ua ub)) d)))))
(define (layered* a b)
  (let* ((res (* (base-value a) (base-value b)))
         (ua (layer-value a 'unit #f))
         (ub (layer-value b 'unit #f))
         (u (cond ((and ua ub) (list '* ua ub)) (ua ua) (ub ub) (else #f)))
         (d (make-layered-datum res (list (cons 'support (merge-supports a b))))))
    (if u (with-layer d 'unit u) d)))
`,_t=`
;; Chapter 7: Propagation, Intervals, Supported Values, and Dependency Tracking
(define *prop-queue* '())
(define (reset-scheduler!) (set! *prop-queue* '()) 'ok)
(define (alert-propagators! props)
  (for-each (lambda (p)
              (unless (memq p *prop-queue*)
                (set! *prop-queue* (append *prop-queue* (list p)))))
            props))
(define (run-scheduler!)
  (if (null? *prop-queue*)
      'done
      (let ((p (car *prop-queue*)))
        (set! *prop-queue* (cdr *prop-queue*))
        (p)
        (run-scheduler!))))

(define (make-interval lo hi) (list 'interval lo hi))
(define (interval? x) (and (pair? x) (eq? (car x) 'interval)))
(define (interval-low x) (cadr x))
(define (interval-high x) (caddr x))
(define (intersect-intervals a b)
  (let ((lo (max (interval-low a) (interval-low b)))
        (hi (min (interval-high a) (interval-high b))))
    (if (> lo hi) 'contradiction (make-interval lo hi))))
(define (interval+ a b)
  (make-interval (+ (interval-low a) (interval-low b))
                 (+ (interval-high a) (interval-high b))))
(define (interval- a b)
  (make-interval (- (interval-low a) (interval-high b))
                 (- (interval-high a) (interval-low b))))
(define (interval* a b)
  (let* ((p1 (* (interval-low a) (interval-low b)))
         (p2 (* (interval-low a) (interval-high b)))
         (p3 (* (interval-high a) (interval-low b)))
         (p4 (* (interval-high a) (interval-high b))))
    (make-interval (min p1 p2 p3 p4) (max p1 p2 p3 p4))))
(define (interval/ a b)
  (if (and (<= (interval-low b) 0) (>= (interval-high b) 0))
      'contradiction
      (interval* a (make-interval (/ 1 (interval-high b)) (/ 1 (interval-low b))))))

(define (prop-merge old new)
  (cond
    ((eq? old 'nothing) new)
    ((eq? new 'nothing) old)
    ((or (eq? old 'contradiction) (eq? new 'contradiction)) 'contradiction)
    ((and (interval? old) (interval? new)) (intersect-intervals old new))
    ((equal? old new) old)
    (else 'contradiction)))

(define (make-cell name)
  (let ((val 'nothing)
        (neighbors '()))
    (define (me msg . args)
      (case msg
        ((name) name)
        ((content) val)
        ((add-content)
         (let ((merged (prop-merge val (car args))))
           (if (not (equal? merged val))
               (begin (set! val merged)
                      (alert-propagators! neighbors)
                      merged)
               val)))
        ((new-neighbor!)
         (unless (memq (car args) neighbors)
           (set! neighbors (cons (car args) neighbors))
           (alert-propagators! (list (car args))))
         'ok)
        (else (error "Unknown cell message" msg))))
    me))
(define (content cell) (cell 'content))
(define (add-content cell inc) (cell 'add-content inc))
(define (new-neighbor! cell prop) (cell 'new-neighbor! prop))

(define (make-propagator neighbors fn)
  (for-each (lambda (c) (new-neighbor! c fn)) neighbors)
  fn)
(define (p:lift op)
  (lambda (a b out)
    (make-propagator (list a b)
      (lambda ()
        (let ((va (content a)) (vb (content b)))
          (unless (or (eq? va 'nothing) (eq? vb 'nothing)
                      (eq? va 'contradiction) (eq? vb 'contradiction))
            (add-content out
              (if (and (interval? va) (interval? vb))
                  (case op ((+) (interval+ va vb)) ((-) (interval- va vb)) ((*) (interval* va vb)) ((/) (interval/ va vb)))
                  (case op ((+) (+ va vb)) ((-) (- va vb)) ((*) (* va vb)) ((/) (/ va vb)))))))))))
(define p:+ (p:lift '+))
(define p:- (p:lift '-))
(define p:* (p:lift '*))
(define p:/ (p:lift '/))
(define (c:+ a b s) (p:+ a b s) (p:- s a b) (p:- s b a) 'ok)
(define (c:* a b p) (p:* a b p) (p:/ p a b) (p:/ p b a) 'ok)
`;function ft(e){let t=[Pt];return(e==="2"||e==="8"||e==="A")&&t.push(be),(e==="3"||e==="8"||e==="A")&&t.push(be,Re),(e==="4"||e==="8")&&t.push(be,Re,dt),(e==="5"||e==="8")&&t.push(be,Re,jt),(e==="6"||e==="8")&&t.push(be,Re,ut),(e==="7"||e==="8")&&t.push(be,dt,ut,_t),Array.from(new Set(t)).join(`
`)}var T=class{constructor(t,s){this.car=t;this.cdr=s}},Me=class extends Map{constructor(s){super();this.outer=s}find(s){for(let a=this;a;a=a.outer)if(a.has(s))return a;throw Error("Unbound name: "+s.description)}},te=class{constructor(t,s,a,d=""){this.params=t;this.body=s;this.env=a;this.label=d}},ve=class{constructor(t){this.kont=t}},Le=class{constructor(t,s,a){this.expr=t;this.env=s;this.memo=a;this.done=!1;this.value=null}},le=class{constructor(t){this.mode=t;this.entries=new Map;this.refMap=new Map}get(t,s=!1){if(this.mode==="eq")return this.refMap.has(t)?this.refMap.get(t):s;let a=G(t);return this.entries.has(a)?this.entries.get(a)[1]:s}has(t){return this.mode==="eq"?this.refMap.has(t):this.entries.has(G(t))}put(t,s){this.mode==="eq"?this.refMap.set(t,s):this.entries.set(G(t),[t,s])}remove(t){this.mode==="eq"?this.refMap.delete(t):this.entries.delete(G(t))}toAlist(){let t=[];if(this.mode==="eq")for(let[s,a]of this.refMap.entries())t.push(new T(s,a));else for(let[,[s,a]]of this.entries.entries())t.push(new T(s,a));return z(...t)}keys(){let t=[];if(this.mode==="eq")for(let s of this.refMap.keys())t.push(s);else for(let[,[s]]of this.entries.entries())t.push(s);return z(...t)}},v=Symbol.for;function $(e,t){if(!e)throw Error(t)}var I=e=>($(e instanceof T,"Expected a pair"),e),pe=e=>($(typeof e=="symbol","Expected a symbol"),e),S=e=>($(typeof e=="number","Expected a number"),e),R=e=>($(typeof e=="string","Expected a string"),e),Pe=e=>($(Array.isArray(e),"Expected a vector"),e),Ve=e=>($(e instanceof le,"Expected a hash table"),e),z=(...e)=>e.reduceRight((t,s)=>new T(s,t),null);function L(e){let t=[];for(;e!==null;)$(t.length<25e3,"Cyclic or overly long list"),t.push(I(e).car),e=I(e).cdr;return t}function Dt(e){let t=25e3;for(;e instanceof T&&t-- >0;)e=e.cdr;return e===null}function G(e,t=4096){let s=new Set;function a(d){if(--t<0)return"...";if(d instanceof T||Array.isArray(d)){if(s.has(d))return"#cycle";s.add(d);let x=[],h;if(Array.isArray(d)){for(let c of d)if(x.push(a(c)),t<0)break;h="#("+x.join(" ")+")"}else{let c=d;for(;c instanceof T&&t>=0;)x.push(a(c.car)),c=c.cdr;h="("+x.join(" ")+(c===null?"":" . "+a(c))+")"}return s.delete(d),h}return d instanceof te?d.label?"#procedure:"+d.label:"#procedure":typeof d=="function"?"#primitive":d instanceof ve?"#continuation":d instanceof Le?"#promise":d instanceof le?"#hash-table":typeof d=="symbol"?d.description:typeof d=="string"?JSON.stringify(d.slice(0,4096)):d===null?"()":d===!0?"#t":d===!1?"#f":Object.is(d,-0)?"0":String(d)}return a(e).slice(0,8192)}function oe(e,t,s=0){return e===t?!0:s>80?!1:e instanceof T&&t instanceof T?oe(e.car,t.car,s+1)&&oe(e.cdr,t.cdr,s+1):Array.isArray(e)&&Array.isArray(t)?e.length===t.length&&e.every((a,d)=>oe(a,t[d],s+1)):!1}function It(e){let t=/;[^\n]*|"(?:\\.|[^"\\])*"|#\(|,@|[()`',]|[^\s()`',;"]+|"/g,s=e.match(t)?.filter(h=>!h.startsWith(";"))??[],a=0;function d(){let h=s[a++];if($(h!==void 0&&h!==")"&&h!=='"',"Unexpected token or end of input"),h==="'")return z(v("quote"),d());if(h==="`")return z(v("quasiquote"),d());if(h===",")return z(v("unquote"),d());if(h===",@")return z(v("unquote-splicing"),d());if(h==="#("){let c=[];for(;s[a]!==")";)$(a<s.length,"Expected ) to close vector"),c.push(d());return a++,c}if(h==="("){let c=[];for(;s[a]!==")"&&s[a]!==".";)$(a<s.length,"Expected )"),c.push(d());let f=s[a]==="."?(a++,d()):null;return $(s[a++]===")","Expected )"),c.reduceRight((b,w)=>new T(w,b),f)}if(h.startsWith('"'))return JSON.parse(h);if(h==="#t"||h==="#true")return!0;if(h==="#f"||h==="#false")return!1;if(/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(h)){let c=Number(h);if(Number.isFinite(c))return c}return v(h)}let x=[];for(;a<s.length;)x.push(d());return x}var pt=v("__apply__"),Qe=v("__callcc__"),mt=v("__map__"),je=v("__for_each__"),gt=v("__filter__"),ht=v("__fold_left__"),xt=v("__any__"),Xe=v("__every__"),bt=v("__find__"),vt=v("__force__");function yt(e,t=15e4){let s=new Me,a=new Map,d=0,x="",h=0,c=[],f=n=>($(Number.isInteger(n)&&S(n)>=0&&S(n)<1e5,"Invalid index"),S(n)),b=n=>($(x.length+n.length<65536,"Output limit exceeded"),x+=n,null);function w(n,i){let o=new Me(n.env),r=n.params,g=0;for(;r instanceof T;)$(g<i.length,"Missing argument"+(n.label?" for "+n.label:"")),o.set(pe(r.car),i[g++]),r=r.cdr;return r!==null?o.set(pe(r),z(...i.slice(g))):$(g===i.length,"Too many arguments"+(n.label?" for "+n.label:"")),o}function E(n){let i=a.get(n);return i||(i=new le("eq"),a.set(n,i)),i}let D={"+":(...n)=>n.map(S).reduce((i,o)=>i+o,0),"*":(...n)=>n.map(S).reduce((i,o)=>i*o,1),"-":(n,...i)=>i.length?i.map(S).reduce((o,r)=>o-r,S(n)):-S(n),"/":(n,...i)=>(i.length?i:[n]).map(S).reduce((o,r)=>($(r!==0,"Division by zero"),o/r),i.length?S(n):1),abs:n=>Math.abs(S(n)),sqrt:n=>Math.sqrt(S(n)),expt:(n,i)=>S(n)**S(i),square:n=>S(n)*S(n),remainder:(n,i)=>S(n)%S(i),modulo:(n,i)=>(S(n)%S(i)+S(i))%S(i),quotient:(n,i)=>Math.trunc(S(n)/S(i)),"even?":n=>S(n)%2===0,"odd?":n=>S(n)%2!==0,"zero?":n=>S(n)===0,"positive?":n=>S(n)>0,"negative?":n=>S(n)<0,"integer?":n=>typeof n=="number"&&Number.isInteger(n),"exact?":n=>typeof n=="number"&&Number.isInteger(n),"inexact?":n=>typeof n=="number"&&!Number.isInteger(n),not:n=>n===!1,"eq?":(n,i)=>n===i,"eqv?":(n,i)=>n===i,"equal?":(n,i)=>oe(n,i),"number?":n=>typeof n=="number","symbol?":n=>typeof n=="symbol","string?":n=>typeof n=="string","boolean?":n=>typeof n=="boolean","vector?":n=>Array.isArray(n),"pair?":n=>n instanceof T,"null?":n=>n===null,"list?":n=>Dt(n),"procedure?":n=>typeof n=="function"||n instanceof te||n instanceof ve||typeof n=="symbol"&&n.description?.startsWith("__")===!0,"hash-table?":n=>n instanceof le,cons:(n,i)=>new T(n,i),list:z,"set-car!":(n,i)=>(I(n).car=i,v("ok")),"set-cdr!":(n,i)=>(I(n).cdr=i,v("ok")),length:n=>L(n).length,append:(...n)=>{if(!n.length)return null;let i=n[n.length-1];for(let o=n.length-2;o>=0;o--)i=L(n[o]).reduceRight((r,g)=>new T(g,r),i);return i},reverse:n=>z(...L(n).reverse()),"list-ref":(n,i)=>{let o=L(n),r=f(i);return $(r<o.length,"List index out of bounds"),o[r]},"list-tail":(n,i)=>{let o=f(i),r=n;for(;o-- >0;)r=I(r).cdr;return r},"list-head":(n,i)=>z(...L(n).slice(0,f(i))),sublist:(n,i,o)=>z(...L(n).slice(f(i),f(o))),"make-list":(n,i=!1)=>z(...Array(f(n)).fill(i)),iota:(n,i=0,o=1)=>{let r=f(n),g=S(i),m=S(o);return z(...Array.from({length:r},(k,N)=>g+N*m))},"list-copy":n=>z(...L(n)),assoc:(n,i)=>L(i).find(o=>oe(I(o).car,n))??!1,assq:(n,i)=>L(i).find(o=>I(o).car===n)??!1,assv:(n,i)=>L(i).find(o=>I(o).car===n)??!1,member:(n,i)=>{let o=i,r=25e3;for(;o!==null&&r-- >0;){if(oe(I(o).car,n))return o;o=I(o).cdr}return!1},memq:(n,i)=>{let o=i,r=25e3;for(;o!==null&&r-- >0;){if(I(o).car===n)return o;o=I(o).cdr}return!1},memv:(n,i)=>{let o=i,r=25e3;for(;o!==null&&r-- >0;){if(I(o).car===n)return o;o=I(o).cdr}return!1},delete:(n,i)=>z(...L(i).filter(o=>!oe(o,n))),delq:(n,i)=>z(...L(i).filter(o=>o!==n)),"symbol->string":n=>pe(n).description,"string->symbol":n=>v(R(n)),"number->string":n=>String(S(n)),"string->number":n=>{let i=Number(R(n));return Number.isFinite(i)?i:!1},"string-append":(...n)=>{let i=n.map(R).join("");return $(i.length<=2e5,"String limit exceeded"),i},"string-length":n=>R(n).length,"string-ref":(n,i)=>{let o=R(n),r=f(i);return $(r<o.length,"String index out of bounds"),o[r]},substring:(n,i,o)=>R(n).slice(f(i),f(o)),"string=?":(n,i)=>R(n)===R(i),"string<?":(n,i)=>R(n)<R(i),"string>?":(n,i)=>R(n)>R(i),"string-contains":(n,i)=>{let o=R(n).indexOf(R(i));return o>=0?o:!1},"string-split":(n,i=" ")=>z(...R(n).split(R(i))),"string-join":(n,i="")=>L(n).map(R).join(R(i)),"regexp-match":(n,i)=>{let o=new RegExp(R(n)),r=R(i).match(o);return r?z(...r.map(g=>g===void 0?!1:g)):!1},"regexp-search":(n,i)=>new RegExp(R(n)).test(R(i)),vector:(...n)=>n,"make-vector":(n,i=!1)=>Array(f(n)).fill(i),"vector-length":n=>Pe(n).length,"vector-ref":(n,i)=>{let o=Pe(n),r=f(i);return $(r<o.length,"Vector index out of bounds"),o[r]},"vector-set!":(n,i,o)=>{let r=Pe(n),g=f(i);return $(g<r.length,"Vector index out of bounds"),r[g]=o,v("ok")},"vector->list":n=>z(...Pe(n)),"list->vector":n=>L(n),"make-eq-hash-table":()=>new le("eq"),"make-equal-hash-table":()=>new le("equal"),"hash-table/get":(n,i,o=!1)=>Ve(n).get(i,o),"hash-table/put!":(n,i,o)=>(Ve(n).put(i,o),v("ok")),"hash-table/delete!":(n,i)=>(Ve(n).remove(i),v("ok")),"hash-table/->alist":n=>Ve(n).toAlist(),"hash-table/keys":n=>Ve(n).keys(),"attach-metadata!":(n,i,o)=>(E(n).put(i,o),n),"get-metadata":(n,i,o=!1)=>{let r=a.get(n);return r?r.get(i,o):o},"has-metadata?":(n,i)=>{let o=a.get(n);return o?o.has(i):!1},"procedure-arity-min":n=>{if(n instanceof te){let i=0,o=n.params;for(;o instanceof T;)i++,o=o.cdr;return i}return 0},"procedure-arity-max":n=>{if(n instanceof te){let i=0,o=n.params;for(;o instanceof T;)i++,o=o.cdr;return o===null?i:!1}return!1},gensym:(n="g")=>v((typeof n=="symbol"?n.description:String(n))+"_"+ ++h),"stream-car":n=>I(n).car,"stream-null?":n=>n===null,display:n=>b(typeof n=="string"?n:G(n)),write:n=>b(G(n)),pp:n=>b(G(n)+`
`),newline:()=>b(`
`),assert:(n,i="Assertion failed")=>($(n!==!1,typeof i=="string"?i:G(i)),!0),warn:(...n)=>b("WARN: "+n.map(i=>G(i)).join(" ")+`
`),error:(...n)=>{throw Error(n.map(i=>typeof i=="string"?i:G(i)).join(" "))}};for(let n of["sin","cos","tan","atan","log","exp","floor","ceiling","round","min","max"]){let i=n==="ceiling"?Math.ceil:Math[n];D[n]=(...o)=>i(...o.map(S))}for(let n of["=","<",">","<=",">="])D[n]=(...i)=>i.map(S).every((o,r,g)=>{if(!r)return!0;let m=g[r-1];return n==="="?m===o:n==="<"?m<o:n===">"?m>o:n==="<="?m<=o:m>=o});for(let n=2;n<32;n++){let i=n.toString(2).slice(1).replace(/1/g,"a").replace(/0/g,"d");D["c"+i+"r"]=o=>i.split("").reduceRight((r,g)=>g==="a"?I(r).car:I(r).cdr,o)}for(let[n,i]of Object.entries(D))s.set(v(n),i);s.set(v("apply"),pt),s.set(v("call/cc"),Qe),s.set(v("call-with-current-continuation"),Qe),s.set(v("map"),mt),s.set(v("for-each"),je),s.set(v("filter"),gt),s.set(v("fold-left"),ht),s.set(v("any"),xt),s.set(v("every"),Xe),s.set(v("find"),bt),s.set(v("force"),vt),s.set(v("nil"),null),s.set(v("the-empty-stream"),null),s.set(v("true"),!0),s.set(v("false"),!1);function A(n,i,o){return $(n.length>0,"Missing expression"),n.length===1?{mode:"eval",expr:n[0],env:i,kont:o}:{mode:"eval",expr:n[0],env:i,kont:{tag:"begin",rest:n.slice(1),env:i,next:o}}}function ge(n,i,o){if(n===pt){$(i.length>=2,"apply expects procedure and argument list");let r=i[0],g=i.slice(1,-1),m=L(i[i.length-1]);return{mode:"apply",fn:r,args:[...g,...m],kont:o}}if(n===Qe)return $(i.length===1,"call/cc expects one procedure"),{mode:"apply",fn:i[0],args:[new ve(o)],kont:o};if(n===mt||n===je){$(i.length>=2,"map expects a procedure and at least one list");let r=i[0],g=i.slice(1).map(L),m=g[0].length;if($(g.every(N=>N.length===m),"Expected equal-length lists in map"),m===0)return{mode:"return",val:n===je?v("ok"):null,kont:o};let k=g.map(N=>N[0]);return{mode:"apply",fn:r,args:k,kont:{tag:"map-step",fn:r,cols:g,index:1,acc:[],isForEach:n===je,next:o}}}if(n===gt){$(i.length===2,"filter expects predicate and list");let r=L(i[1]);return r.length?{mode:"apply",fn:i[0],args:[r[0]],kont:{tag:"filter-step",fn:i[0],items:r,index:0,acc:[],next:o}}:{mode:"return",val:null,kont:o}}if(n===ht){$(i.length===3,"fold-left expects proc, init, list");let r=L(i[2]);return r.length?{mode:"apply",fn:i[0],args:[i[1],r[0]],kont:{tag:"fold-step",fn:i[0],items:r,index:1,next:o}}:{mode:"return",val:i[1],kont:o}}if(n===xt||n===Xe){$(i.length===2,"any/every expects predicate and list");let r=L(i[1]),g=n===Xe;return r.length?{mode:"apply",fn:i[0],args:[r[0]],kont:{tag:"any-step",fn:i[0],items:r,index:1,every:g,next:o}}:{mode:"return",val:g,kont:o}}if(n===bt){$(i.length===2,"find expects predicate and list");let r=L(i[1]);return r.length?{mode:"apply",fn:i[0],args:[r[0]],kont:{tag:"find-step",fn:i[0],items:r,index:0,next:o}}:{mode:"return",val:!1,kont:o}}if(n===vt){$(i.length===1,"force expects one argument");let r=i[0];return r instanceof Le?r.done?{mode:"return",val:r.value,kont:o}:{mode:"eval",expr:r.expr,env:r.env,kont:{tag:"force-memo",thunk:r,next:o}}:{mode:"return",val:r,kont:o}}throw Error("Expected a procedure")}function $e(n){if(!n.length)return null;let i=A(n,s,null);for(;;){if($(++d<=t,"Step limit exceeded"),i.mode==="eval"){let{expr:g,env:m,kont:k}=i;if(c.length<300){let B=m===s?"":Array.from(m).slice(0,4).map(([H,Y])=>H.description+"="+G(Y,8)).join(" ");c.push(G(g,18).slice(0,180)+(B?" | "+B.slice(0,110):""))}if(typeof g=="symbol"){i={mode:"return",val:m.find(g).get(g),kont:k};continue}if(!(g instanceof T)){i={mode:"return",val:g,kont:k};continue}let N=L(g),U=N[0],y=N.slice(1),X=typeof U=="symbol"?U.description:"";switch(X){case"quote":$(y.length===1,"quote expects one datum"),i={mode:"return",val:y[0],kont:k};continue;case"quasiquote":$(y.length===1,"quasiquote expects one datum"),i={mode:"qq",expr:y[0],level:1,env:m,kont:k};continue;case"if":$(y.length>=2&&y.length<=3,"if expects 2 or 3 forms"),i={mode:"eval",expr:y[0],env:m,kont:{tag:"if",consequent:y[1],alternate:y[2]??!1,env:m,next:k}};continue;case"when":$(y.length>=2,"when expects test and body"),i={mode:"eval",expr:y[0],env:m,kont:{tag:"if",consequent:z(v("begin"),...y.slice(1)),alternate:!1,env:m,next:k}};continue;case"unless":$(y.length>=2,"unless expects test and body"),i={mode:"eval",expr:y[0],env:m,kont:{tag:"if",consequent:!1,alternate:z(v("begin"),...y.slice(1)),env:m,next:k}};continue;case"begin":i=y.length?A(y,m,k):{mode:"return",val:null,kont:k};continue;case"lambda":$(y.length>=2,"lambda expects parameters and body"),i={mode:"return",val:new te(y[0],y.slice(1),m),kont:k};continue;case"define":{$(y.length>=2,"define expects target and body");let B=y[0],H=y.slice(1);if(B instanceof T){for(;B.car instanceof T;)H=[z(v("lambda"),B.cdr,...H)],B=B.car;let Y=pe(B.car);m.set(Y,new te(B.cdr,H,m,Y.description)),i={mode:"return",val:v("ok"),kont:k}}else{let Y=pe(B);i={mode:"eval",expr:H[0],env:m,kont:{tag:"define",name:Y,env:m,next:k}}}continue}case"set!":$(y.length===2,"set! expects name and expression"),i={mode:"eval",expr:y[1],env:m,kont:{tag:"set",name:pe(y[0]),env:m,next:k}};continue;case"delay":$(y.length===1,"delay expects one expression"),i={mode:"return",val:new Le(y[0],m,!0),kont:k};continue;case"cons-stream":$(y.length===2,"cons-stream expects head and tail"),i={mode:"eval",expr:z(v("cons"),y[0],z(v("delay"),y[1])),env:m,kont:k};continue;case"and":y.length?y.length===1?i={mode:"eval",expr:y[0],env:m,kont:k}:i={mode:"eval",expr:y[0],env:m,kont:{tag:"and",rest:y.slice(1),env:m,next:k}}:i={mode:"return",val:!0,kont:k};continue;case"or":y.length?y.length===1?i={mode:"eval",expr:y[0],env:m,kont:k}:i={mode:"eval",expr:y[0],env:m,kont:{tag:"or",rest:y.slice(1),env:m,next:k}}:i={mode:"return",val:!1,kont:k};continue;case"cond":{let B=y.map(L);if(!B.length){i={mode:"return",val:!1,kont:k};continue}let[H,...Y]=B;H[0]===v("else")?i=A(H.slice(1),m,k):i={mode:"eval",expr:H[0],env:m,kont:{tag:"cond",clauses:[H,...Y],env:m,next:k}};continue}case"case":{$(y.length>=2,"case expects key and clauses");let B=y.slice(1).map(L);i={mode:"eval",expr:y[0],env:m,kont:{tag:"case",clauses:B,env:m,next:k}};continue}case"let":case"let*":case"letrec":{let B=[...y],H=X==="let"&&typeof B[0]=="symbol"?B.shift():null;$(B.length>=2,X+" expects bindings and body");let Y=L(B[0]).map(L),Ee=Y.map(se=>pe(se[0])),ee=Y.map(se=>se[1]),he=B.slice(1),F=new Me(m);if(H){let se=new te(z(...Ee),he,F,H.description);F.set(H,se),ee.length?i={mode:"eval",expr:ee[0],env:m,kont:{tag:"app-args",fn:se,done:[],rest:ee.slice(1),env:m,next:k}}:i=A(he,F,k);continue}if(!ee.length){i=A(he,F,k);continue}if(X==="letrec"){for(let se of Ee)F.set(se,null);i={mode:"eval",expr:ee[0],env:F,kont:{tag:"let-vals",names:Ee,vals:ee.slice(1),done:[],body:he,env:F,scope:F,sequential:!0,next:k}}}else X==="let*"?i={mode:"eval",expr:ee[0],env:F,kont:{tag:"let-vals",names:Ee,vals:ee.slice(1),done:[],body:he,env:F,scope:F,sequential:!0,next:k}}:i={mode:"eval",expr:ee[0],env:m,kont:{tag:"let-vals",names:Ee,vals:ee.slice(1),done:[],body:he,env:m,scope:F,sequential:!1,next:k}};continue}}i={mode:"eval",expr:U,env:m,kont:{tag:"app-op",args:y,env:m,next:k}};continue}if(i.mode==="qq"){let{expr:g,level:m,env:k,kont:N}=i;if(!(g instanceof T)){i={mode:"return",val:g,kont:N};continue}let U=L(g);if(U[0]===v("unquote")&&m===1){i={mode:"eval",expr:U[1],env:k,kont:N};continue}let y=m+(U[0]===v("quasiquote")?1:U[0]===v("unquote")?-1:0);if(!U.length){i={mode:"return",val:null,kont:N};continue}let X=U[0];X instanceof T&&X.car===v("unquote-splicing")&&y===1?i={mode:"eval",expr:I(X.cdr).car,env:k,kont:{tag:"qq-splice",prefix:[],rest:U.slice(1),level:y,env:k,next:N}}:i={mode:"qq",expr:X,level:y,env:k,kont:{tag:"qq-list",prefix:[],rest:U.slice(1),level:y,env:k,next:N}};continue}if(i.mode==="apply"){let{fn:g,args:m,kont:k}=i;if(typeof g=="function"){i={mode:"return",val:g(...m),kont:k};continue}if(g instanceof te){let N=w(g,m);i=A(g.body,N,k);continue}if(g instanceof ve){$(m.length<=1,"Continuation expects 0 or 1 argument"),i={mode:"return",val:m[0]??null,kont:g.kont};continue}if(typeof g=="symbol"){i=ge(g,m,k);continue}throw Error("Expected a procedure, got "+G(g,16))}let{val:o,kont:r}=i;if(!r)return o;switch(r.tag){case"if":i={mode:"eval",expr:o!==!1?r.consequent:r.alternate,env:r.env,kont:r.next};continue;case"begin":i=A(r.rest,r.env,r.next);continue;case"define":r.env.set(r.name,o),i={mode:"return",val:v("ok"),kont:r.next};continue;case"set":r.env.find(r.name).set(r.name,o),i={mode:"return",val:v("ok"),kont:r.next};continue;case"and":o===!1?i={mode:"return",val:!1,kont:r.next}:r.rest.length===1?i={mode:"eval",expr:r.rest[0],env:r.env,kont:r.next}:i={mode:"eval",expr:r.rest[0],env:r.env,kont:{tag:"and",rest:r.rest.slice(1),env:r.env,next:r.next}};continue;case"or":o!==!1?i={mode:"return",val:o,kont:r.next}:r.rest.length===1?i={mode:"eval",expr:r.rest[0],env:r.env,kont:r.next}:i={mode:"eval",expr:r.rest[0],env:r.env,kont:{tag:"or",rest:r.rest.slice(1),env:r.env,next:r.next}};continue;case"cond":{let[g,...m]=r.clauses;o!==!1?g.length===1?i={mode:"return",val:o,kont:r.next}:g[1]===v("=>")?i={mode:"eval",expr:g[2],env:r.env,kont:{tag:"cond-arrow",procExpr:o,env:r.env,next:r.next}}:i=A(g.slice(1),r.env,r.next):m.length?m[0][0]===v("else")?i=A(m[0].slice(1),r.env,r.next):i={mode:"eval",expr:m[0][0],env:r.env,kont:{tag:"cond",clauses:m,env:r.env,next:r.next}}:i={mode:"return",val:!1,kont:r.next};continue}case"cond-arrow":i={mode:"apply",fn:o,args:[r.procExpr],kont:r.next};continue;case"case":{let g=r.clauses.find(m=>m[0]===v("else")||L(m[0]).some(k=>oe(k,o)));i=g?A(g.slice(1),r.env,r.next):{mode:"return",val:!1,kont:r.next};continue}case"let-vals":{let g=[...r.done,o];r.sequential&&r.scope.set(r.names[g.length-1],o),r.vals.length?i={mode:"eval",expr:r.vals[0],env:r.env,kont:{...r,vals:r.vals.slice(1),done:g}}:(r.sequential||r.names.forEach((m,k)=>r.scope.set(m,g[k])),i=A(r.body,r.scope,r.next));continue}case"app-op":r.args.length?i={mode:"eval",expr:r.args[0],env:r.env,kont:{tag:"app-args",fn:o,done:[],rest:r.args.slice(1),env:r.env,next:r.next}}:i={mode:"apply",fn:o,args:[],kont:r.next};continue;case"app-args":{let g=[...r.done,o];r.rest.length?i={mode:"eval",expr:r.rest[0],env:r.env,kont:{...r,done:g,rest:r.rest.slice(1)}}:i={mode:"apply",fn:r.fn,args:g,kont:r.next};continue}case"qq-list":case"qq-splice":{let g=r.tag==="qq-splice"?[...r.prefix,...L(o)]:[...r.prefix,o];if(!r.rest.length)i={mode:"return",val:z(...g),kont:r.next};else{let m=r.rest[0];m instanceof T&&m.car===v("unquote-splicing")&&r.level===1?i={mode:"eval",expr:I(m.cdr).car,env:r.env,kont:{tag:"qq-splice",prefix:g,rest:r.rest.slice(1),level:r.level,env:r.env,next:r.next}}:i={mode:"qq",expr:m,level:r.level,env:r.env,kont:{tag:"qq-list",prefix:g,rest:r.rest.slice(1),level:r.level,env:r.env,next:r.next}}}continue}case"map-step":{let g=r.isForEach?r.acc:[...r.acc,o];if(r.index>=r.cols[0].length)i={mode:"return",val:r.isForEach?v("ok"):z(...g),kont:r.next};else{let m=r.cols.map(k=>k[r.index]);i={mode:"apply",fn:r.fn,args:m,kont:{...r,index:r.index+1,acc:g}}}continue}case"filter-step":{let g=o!==!1?[...r.acc,r.items[r.index]]:r.acc,m=r.index+1;m>=r.items.length?i={mode:"return",val:z(...g),kont:r.next}:i={mode:"apply",fn:r.fn,args:[r.items[m]],kont:{...r,index:m,acc:g}};continue}case"fold-step":{r.index>=r.items.length?i={mode:"return",val:o,kont:r.next}:i={mode:"apply",fn:r.fn,args:[o,r.items[r.index]],kont:{...r,index:r.index+1}};continue}case"any-step":{!r.every&&o!==!1?i={mode:"return",val:o,kont:r.next}:r.every&&o===!1?i={mode:"return",val:!1,kont:r.next}:r.index>=r.items.length?i={mode:"return",val:r.every?o:!1,kont:r.next}:i={mode:"apply",fn:r.fn,args:[r.items[r.index]],kont:{...r,index:r.index+1}};continue}case"find-step":{if(o!==!1)i={mode:"return",val:r.items[r.index],kont:r.next};else{let g=r.index+1;g>=r.items.length?i={mode:"return",val:!1,kont:r.next}:i={mode:"apply",fn:r.fn,args:[r.items[g]],kont:{...r,index:g}}}continue}case"force-memo":r.thunk.value=o,r.thunk.done=r.thunk.memo,i={mode:"return",val:o,kont:r.next};continue}}}try{$(e.length<=26e4,"Source code size limit exceeded");let n=It(e);return{value:G($e(n)),output:x,frames:c,steps:d}}catch(n){return{error:n.message,value:"",output:x,frames:c,steps:d}}}var Wt="sdf-conservatory",ye="progress",kt="save";function Zt(){return new Promise((e,t)=>{let s=indexedDB.open(Wt,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains(ye)||s.result.createObjectStore(ye)},s.onsuccess=()=>e(s.result),s.onerror=()=>t(s.error)})}var et=null;function wt(){return et||(et=Zt()),et}async function $t(){if(typeof indexedDB>"u")return;let e=await wt();return new Promise((t,s)=>{let a=e.transaction(ye).objectStore(ye).get(kt);a.onsuccess=()=>t(a.result),a.onerror=()=>s(a.error)})}async function Et(e){if(typeof indexedDB>"u")return;let t=await wt();return new Promise((s,a)=>{let d=t.transaction(ye,"readwrite");d.oncomplete=()=>s(),d.onabort=()=>a(d.error),d.objectStore(ye).put(e,kt)})}function St(e,t){let s=new Blob([JSON.stringify(t,null,2)],{type:"application/json;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(s),a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}var qt=[{id:"1",x:165,y:405,icon:"I",shortEn:"Sorting Hall",shortZh:"I"},{id:"2",x:300,y:345,icon:"II",shortEn:"Combinators",shortZh:"II"},{id:"3",x:455,y:315,icon:"III",shortEn:"Generics",shortZh:"III"},{id:"4",x:615,y:340,icon:"IV",shortEn:"Patterns",shortZh:"IV"},{id:"5",x:750,y:265,icon:"V",shortEn:"Continuations",shortZh:"V"},{id:"6",x:605,y:190,icon:"VI",shortEn:"Layering",shortZh:"VI"},{id:"7",x:430,y:150,icon:"VII",shortEn:"Propagation",shortZh:"VII"},{id:"8",x:265,y:175,icon:"VIII",shortEn:"Epilogue",shortZh:"VIII"},{id:"A",x:115,y:270,icon:"A",shortEn:"App. A",shortZh:"A"},{id:"B",x:115,y:155,icon:"B",shortEn:"App. B",shortZh:"B"}];function Vt(e,t){let s=[["1","2"],["2","3"],["3","4"],["4","5"],["5","6"],["6","7"],["7","8"],["B","1"],["A","2"]],a=Object.fromEntries(qt.map(c=>[c.id,c])),d=Array.from({length:34},(c,f)=>{let b=(f*197+43)%880+10,w=(f*89+19)%180+12,E=f%3===0?2.1:1.2;return`<circle cx="${b}" cy="${w}" r="${E}" fill="#fde68a" opacity="${(.35+f%5*.13).toFixed(2)}"/>`}).join(""),x=s.map(([c,f])=>{let b=a[c],w=a[f];return`<path class="${xe(e,f)?"stair-open":"stair-locked"}" d="M ${b.x} ${b.y} Q ${(b.x+w.x)/2} ${(b.y+w.y)/2-22} ${w.x} ${w.y}" fill="none"/>`}).join(""),h=qt.map(c=>{let f=xe(e,c.id),b=ae(e,c.id)&&!["A","B"].includes(c.id),w=e.wing===c.id,E=t[c.id]??c.shortEn,D=b?"#34d399":w?"#fbbf24":f?"#60a5fa":"#475569",A=w?`<circle cx="${c.x}" cy="${c.y}" r="30" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-dasharray="5 4"/>`:"";return`
      <g class="castle-node ${f?"is-open":"is-locked"} ${w?"is-active":""}" data-wing="${c.id}" tabindex="0" role="button" aria-label="${E}">
        ${A}
        <polygon points="${c.x-16},${c.y-8} ${c.x},${c.y-34} ${c.x+16},${c.y-8}" fill="#1e293b" stroke="${D}" stroke-width="2"/>
        <rect x="${c.x-18}" y="${c.y-8}" width="36" height="24" rx="5" fill="#0f172a" stroke="${D}" stroke-width="2.2"/>
        <text x="${c.x}" y="${c.y+8}" text-anchor="middle" fill="${D}" font-size="13" font-weight="700">${c.icon}</text>
        <text x="${c.x}" y="${c.y+33}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="600">${E.slice(0,18)}</text>
      </g>`}).join("");return`
  <svg viewBox="0 0 900 470" class="castle-svg" role="img" aria-label="Grand Conservatory Castle Map">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b132b"/>
        <stop offset="55%" stop-color="#1c2541"/>
        <stop offset="100%" stop-color="#162032"/>
      </linearGradient>
      <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="900" height="470" rx="18" fill="url(#skyGrad)"/>
    ${d}
    <circle cx="812" cy="74" r="28" fill="#fef3c7" opacity="0.9"/>
    <circle cx="822" cy="68" r="24" fill="#0b132b"/>
    <path d="M0 390 Q210 315 430 355 T900 345 L900 470 L0 470 Z" fill="url(#hillGrad)"/>
    <path d="M180 395 L235 200 L330 220 L430 105 L535 210 L650 165 L750 250 L795 395 Z" fill="#131c31" stroke="#334155" stroke-width="1.5" opacity="0.88"/>
    ${x}
    ${h}
  </svg>`}function Mt(){return{combMode:"spread",trieKey:"number-vector",ambStep:1,layerUnits:!0,layerSupport:!0,propA:[4,7],propB:[6,9]}}function Lt(e,t,s){let a=(d,x)=>s===1?d:x??d;if(e==="1")return`<div class="viz-card">
      <div class="viz-head"><b>Parti &amp; Generate-and-Test (Fig. 1.1 &amp; 1.2)</b></div>
      <svg viewBox="0 0 640 150" class="viz-svg">
        <rect x="20" y="45" width="120" height="58" rx="10" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="80" y="72" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">Generator</text>
        <text x="80" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">1..15 candidates</text>
        <line x1="140" y1="74" x2="215" y2="74" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="215" y="45" width="135" height="58" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <text x="282" y="72" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">Smart Interface</text>
        <text x="282" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">even? &amp; mod 3 = 0</text>
        <line x1="350" y1="74" x2="430" y2="74" stroke="#34d399" stroke-width="2.5"/>
        <rect x="430" y="45" width="185" height="58" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="522" y="72" text-anchor="middle" fill="#a7f3d0" font-size="13" font-weight="700">Degenerate Output</text>
        <text x="522" y="90" text-anchor="middle" fill="#ecfdf5" font-size="12">(6 12) verified!</text>
      </svg>
    </div>`;if(e==="2"){let x=[["compose","compose (Fig 2.1)"],["parallel","parallel-combine (Fig 2.2)"],["spread","spread-combine (Fig 2.3)"],["permute","permute-arguments (Fig 2.7)"]].map(([c,f])=>`<button type="button" class="viz-btn ${t.combMode===c?"active":""}" data-viz="comb:${c}">${f}</button>`).join(""),h="";return t.combMode==="compose"?h=`<rect x="25" y="55" width="90" height="42" rx="8" fill="#1e293b" stroke="#94a3b8"/>
        <text x="70" y="81" text-anchor="middle" fill="#f8fafc" font-size="13">x = 4</text>
        <line x1="115" y1="76" x2="185" y2="76" stroke="#60a5fa" stroke-width="2.5"/>
        <rect x="185" y="50" width="110" height="52" rx="10" fill="#1e3a5f" stroke="#60a5fa" stroke-width="2"/>
        <text x="240" y="80" text-anchor="middle" fill="#bfdbfe" font-size="13">g(x) = x + 1</text>
        <line x1="295" y1="76" x2="365" y2="76" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="365" y="50" width="110" height="52" rx="10" fill="#422006" stroke="#fbbf24" stroke-width="2"/>
        <text x="420" y="80" text-anchor="middle" fill="#fde68a" font-size="13">f(y) = y * y</text>
        <line x1="475" y1="76" x2="530" y2="76" stroke="#34d399" stroke-width="2.5"/>
        <text x="575" y="81" text-anchor="middle" fill="#6ee7b7" font-size="15" font-weight="700">25</text>`:t.combMode==="parallel"?h=`<text x="65" y="81" text-anchor="middle" fill="#f8fafc" font-size="13">(3, 4)</text>
        <path d="M95 76 C140 76 140 38 190 38" fill="none" stroke="#60a5fa" stroke-width="2.5"/>
        <path d="M95 76 C140 76 140 116 190 116" fill="none" stroke="#c084fc" stroke-width="2.5"/>
        <rect x="190" y="18" width="115" height="40" rx="8" fill="#1e3a5f" stroke="#60a5fa"/>
        <text x="247" y="43" text-anchor="middle" fill="#bfdbfe" font-size="12">f: (+) -&gt; 7</text>
        <rect x="190" y="96" width="115" height="40" rx="8" fill="#3b0764" stroke="#c084fc"/>
        <text x="247" y="121" text-anchor="middle" fill="#e9d5ff" font-size="12">g: (*) -&gt; 12</text>
        <path d="M305 38 C355 38 355 76 405 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <path d="M305 116 C355 116 355 76 405 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="405" y="54" width="95" height="44" rx="8" fill="#422006" stroke="#fbbf24"/>
        <text x="452" y="81" text-anchor="middle" fill="#fde68a" font-size="13">h: list</text>
        <text x="565" y="81" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="700">(7 12)</text>`:t.combMode==="spread"?h=`<text x="65" y="42" text-anchor="middle" fill="#bfdbfe" font-size="13">a=2, b=3</text>
        <text x="65" y="116" text-anchor="middle" fill="#e9d5ff" font-size="13">c=5</text>
        <line x1="110" y1="38" x2="195" y2="38" stroke="#60a5fa" stroke-width="2.5"/>
        <line x1="110" y1="112" x2="195" y2="112" stroke="#c084fc" stroke-width="2.5"/>
        <rect x="195" y="18" width="120" height="40" rx="8" fill="#1e3a5f" stroke="#60a5fa"/>
        <text x="255" y="43" text-anchor="middle" fill="#bfdbfe" font-size="12">f(arity 2) -&gt; 5</text>
        <rect x="195" y="92" width="120" height="40" rx="8" fill="#3b0764" stroke="#c084fc"/>
        <text x="255" y="117" text-anchor="middle" fill="#e9d5ff" font-size="12">g(arity 1) -&gt; 25</text>
        <path d="M315 38 C365 38 365 76 410 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <path d="M315 112 C365 112 365 76 410 76" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="410" y="54" width="95" height="44" rx="8" fill="#422006" stroke="#fbbf24"/>
        <text x="457" y="81" text-anchor="middle" fill="#fde68a" font-size="13">arity = 3</text>
        <text x="572" y="81" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="700">(5 25)</text>`:h=`<text x="70" y="34" fill="#93c5fd" font-size="12">0: a</text>
        <text x="70" y="64" fill="#c4b5fd" font-size="12">1: b</text>
        <text x="70" y="94" fill="#fde68a" font-size="12">2: c</text>
        <text x="70" y="124" fill="#6ee7b7" font-size="12">3: d</text>
        <line x1="110" y1="30" x2="310" y2="90" stroke="#93c5fd" stroke-width="2"/>
        <line x1="110" y1="60" x2="310" y2="30" stroke="#c4b5fd" stroke-width="2"/>
        <line x1="110" y1="90" x2="310" y2="60" stroke="#fde68a" stroke-width="2"/>
        <line x1="110" y1="120" x2="310" y2="120" stroke="#6ee7b7" stroke-width="2"/>
        <rect x="315" y="18" width="265" height="114" rx="10" fill="#1e293b" stroke="#fbbf24"/>
        <text x="448" y="64" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">(permute-arguments 1 2 0 3)</text>
        <text x="448" y="92" text-anchor="middle" fill="#6ee7b7" font-size="13">f receives (b c a d)</text>`,`<div class="viz-card">
      <div class="viz-head"><b>Combinator Wiring Lab</b><div class="viz-controls">${x}</div></div>
      <svg viewBox="0 0 640 152" class="viz-svg">${h}</svg>
    </div>`}if(e==="3"){let x=[["number-number","(number, number)"],["number-vector","(number, vector)"],["symbol-any","(symbol, *)"]].map(([b,w])=>`<button type="button" class="viz-btn ${t.trieKey===b?"active":""}" data-viz="trie:${b}">${w}</button>`).join(""),h=t.trieKey==="number-number"?"#34d399":"#475569",c=t.trieKey==="number-vector"?"#34d399":"#475569",f=t.trieKey==="symbol-any"?"#34d399":"#475569";return`<div class="viz-card">
      <div class="viz-head"><b>Generic Dispatch Trie (Fig. 3.1)</b><div class="viz-controls">${x}</div></div>
      <svg viewBox="0 0 640 158" class="viz-svg">
        <circle cx="70" cy="78" r="24" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <text x="70" y="82" text-anchor="middle" fill="#fde68a" font-size="12">root</text>
        <line x1="94" y1="68" x2="210" y2="42" stroke="${t.trieKey.startsWith("number")?"#34d399":"#475569"}" stroke-width="2.5"/>
        <line x1="94" y1="88" x2="210" y2="118" stroke="${f}" stroke-width="2.5"/>
        <rect x="210" y="24" width="110" height="36" rx="8" fill="#1e293b" stroke="${t.trieKey.startsWith("number")?"#34d399":"#64748b"}"/>
        <text x="265" y="46" text-anchor="middle" fill="#e2e8f0" font-size="12">arg1: number?</text>
        <rect x="210" y="100" width="110" height="36" rx="8" fill="#1e293b" stroke="${f}"/>
        <text x="265" y="122" text-anchor="middle" fill="#e2e8f0" font-size="12">arg1: symbol?</text>
        <line x1="320" y1="36" x2="430" y2="26" stroke="${h}" stroke-width="2.5"/>
        <line x1="320" y1="48" x2="430" y2="74" stroke="${c}" stroke-width="2.5"/>
        <line x1="320" y1="118" x2="430" y2="122" stroke="${f}" stroke-width="2.5"/>
        <rect x="430" y="10" width="185" height="34" rx="8" fill="#0f172a" stroke="${h}" stroke-width="2"/>
        <text x="522" y="31" text-anchor="middle" fill="#a7f3d0" font-size="12">number? -&gt; numeric +</text>
        <rect x="430" y="56" width="185" height="34" rx="8" fill="#0f172a" stroke="${c}" stroke-width="2"/>
        <text x="522" y="77" text-anchor="middle" fill="#a7f3d0" font-size="12">vector? -&gt; scale-vec</text>
        <rect x="430" y="104" width="185" height="34" rx="8" fill="#0f172a" stroke="${f}" stroke-width="2"/>
        <text x="522" y="125" text-anchor="middle" fill="#a7f3d0" font-size="12">* -&gt; symbolic (+ a b)</text>
      </svg>
    </div>`}if(e==="4")return`<div class="viz-card">
      <div class="viz-head"><b>Pattern Match &amp; Unification Binding View</b></div>
      <svg viewBox="0 0 640 148" class="viz-svg">
        <rect x="20" y="24" width="245" height="44" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="142" y="51" text-anchor="middle" fill="#bfdbfe" font-size="13">(+ (?? a) (* (? x) (? y)) (?? b))</text>
        <rect x="20" y="88" width="245" height="44" rx="8" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
        <text x="142" y="115" text-anchor="middle" fill="#e9d5ff" font-size="13">(+ 1 (* 2 3) 4)</text>
        <line x1="265" y1="76" x2="340" y2="76" stroke="#fbbf24" stroke-width="2.5"/>
        <rect x="340" y="18" width="280" height="114" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <text x="480" y="44" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="700">Unified Dictionary</text>
        <text x="480" y="68" text-anchor="middle" fill="#ecfdf5" font-size="12">a =&gt; (1)   |   b =&gt; (4)</text>
        <text x="480" y="92" text-anchor="middle" fill="#a7f3d0" font-size="12">x =&gt; 2     |   y =&gt; 3</text>
        <text x="480" y="115" text-anchor="middle" fill="#94a3b8" font-size="11">Backtracking tries segment lengths 0, 1, 2...</text>
      </svg>
    </div>`;if(e==="5"){let d=t.ambStep,x=[1,2,3].map(b=>`<button type="button" class="viz-btn ${d===b?"active":""}" data-viz="amb:${b}">Step ${b}</button>`).join(""),h=d>=1?"#f87171":"#475569",c=d>=2?"#34d399":"#475569",f=d>=3?"#34d399":"#475569";return`<div class="viz-card">
      <div class="viz-head"><b>Continuation Clocktower: amb Search Tree (a + b = 5, a &lt; b)</b><div class="viz-controls">${x}</div></div>
      <svg viewBox="0 0 640 156" class="viz-svg">
        <circle cx="320" cy="24" r="18" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <text x="320" y="29" text-anchor="middle" fill="#fde68a" font-size="11">amb</text>
        <line x1="305" y1="36" x2="115" y2="88" stroke="${h}" stroke-width="2.2"/>
        <line x1="320" y1="42" x2="320" y2="88" stroke="${c}" stroke-width="2.2"/>
        <line x1="335" y1="36" x2="525" y2="88" stroke="${f}" stroke-width="2.2"/>
        <rect x="35" y="90" width="160" height="48" rx="8" fill="#1e293b" stroke="${h}" stroke-width="2"/>
        <text x="115" y="112" text-anchor="middle" fill="#fecaca" font-size="12">(1, 2) -&gt; sum 3</text>
        <text x="115" y="129" text-anchor="middle" fill="#f87171" font-size="11">FAIL -&gt; rewind!</text>
        <rect x="240" y="90" width="160" height="48" rx="8" fill="#1e293b" stroke="${c}" stroke-width="2"/>
        <text x="320" y="112" text-anchor="middle" fill="#a7f3d0" font-size="12">(1, 4) -&gt; sum 5</text>
        <text x="320" y="129" text-anchor="middle" fill="#34d399" font-size="11">SOLUTION #1</text>
        <rect x="445" y="90" width="160" height="48" rx="8" fill="#1e293b" stroke="${f}" stroke-width="2"/>
        <text x="525" y="112" text-anchor="middle" fill="#a7f3d0" font-size="12">(2, 3) -&gt; sum 5</text>
        <text x="525" y="129" text-anchor="middle" fill="#34d399" font-size="11">SOLUTION #2</text>
      </svg>
    </div>`}if(e==="6")return`<div class="viz-card">
      <div class="viz-head"><b>Layered Potion Vial Inspector</b>
        <div class="viz-controls">
          <button type="button" class="viz-btn ${t.layerUnits?"active":""}" data-viz="layer:unit">Unit Layer</button>
          <button type="button" class="viz-btn ${t.layerSupport?"active":""}" data-viz="layer:support">Support Layer</button>
        </div>
      </div>
      <svg viewBox="0 0 640 150" class="viz-svg">
        <rect x="30" y="34" width="155" height="82" rx="12" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="107" y="60" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">12</text>
        ${t.layerUnits?'<text x="107" y="82" text-anchor="middle" fill="#fde68a" font-size="12">unit: m</text>':""}
        ${t.layerSupport?'<text x="107" y="102" text-anchor="middle" fill="#a7f3d0" font-size="11">support: (ruler)</text>':""}
        <text x="215" y="80" text-anchor="middle" fill="#fbbf24" font-size="20" font-weight="700">*</text>
        <rect x="245" y="34" width="155" height="82" rx="12" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
        <text x="322" y="60" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="700">5</text>
        ${t.layerUnits?'<text x="322" y="82" text-anchor="middle" fill="#fde68a" font-size="12">unit: N</text>':""}
        ${t.layerSupport?'<text x="322" y="102" text-anchor="middle" fill="#a7f3d0" font-size="11">support: (spring)</text>':""}
        <text x="428" y="80" text-anchor="middle" fill="#34d399" font-size="20" font-weight="700">=</text>
        <rect x="455" y="26" width="165" height="98" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
        <text x="537" y="56" text-anchor="middle" fill="#ecfdf5" font-size="16" font-weight="700">60</text>
        ${t.layerUnits?'<text x="537" y="80" text-anchor="middle" fill="#fde68a" font-size="12">unit: (* m N)</text>':""}
        ${t.layerSupport?'<text x="537" y="104" text-anchor="middle" fill="#a7f3d0" font-size="11">support: (ruler spring)</text>':""}
      </svg>
    </div>`;if(e==="7"){let d=Math.max(t.propA[0],t.propB[0]),x=Math.min(t.propA[1],t.propB[1]),h=d>x,c=h?"CONTRADICTION!":`[${d}, ${x}]`;return`<div class="viz-card">
      <div class="viz-head"><b>Propagator Cell Network (Fig. 7.3 &amp; 7.4)</b>
        <div class="viz-controls">
          <button type="button" class="viz-btn" data-viz="prop:narrow">Tighten Sensor B [5, 6]</button>
          <button type="button" class="viz-btn" data-viz="prop:conflict">Inject Conflict [9, 11]</button>
          <button type="button" class="viz-btn" data-viz="prop:reset">Reset</button>
        </div>
      </div>
      <svg viewBox="0 0 640 152" class="viz-svg">
        <rect x="25" y="18" width="165" height="48" rx="10" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
        <text x="107" y="47" text-anchor="middle" fill="#bfdbfe" font-size="13">Sensor A: [${t.propA[0]}, ${t.propA[1]}]</text>
        <rect x="25" y="88" width="165" height="48" rx="10" fill="#1e293b" stroke="#c084fc" stroke-width="2"/>
        <text x="107" y="117" text-anchor="middle" fill="#e9d5ff" font-size="13">Sensor B: [${t.propB[0]}, ${t.propB[1]}]</text>
        <line x1="190" y1="42" x2="290" y2="76" stroke="#60a5fa" stroke-width="2.5"/>
        <line x1="190" y1="112" x2="290" y2="76" stroke="#c084fc" stroke-width="2.5"/>
        <circle cx="322" cy="76" r="32" fill="#422006" stroke="#fbbf24" stroke-width="2"/>
        <text x="322" y="80" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">merge</text>
        <line x1="354" y1="76" x2="425" y2="76" stroke="${h?"#f87171":"#34d399"}" stroke-width="2.5"/>
        <rect x="425" y="42" width="190" height="68" rx="12" fill="${h?"#450a0a":"#064e3b"}" stroke="${h?"#f87171":"#34d399"}" stroke-width="2.5"/>
        <text x="520" y="70" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">Star Distance Cell</text>
        <text x="520" y="94" text-anchor="middle" fill="${h?"#fca5a5":"#6ee7b7"}" font-size="14" font-weight="700">${c}</text>
      </svg>
    </div>`}return`<div class="viz-card">
    <div class="viz-head"><b>${a("Six Pillars of Living Architecture")}</b></div>
    <svg viewBox="0 0 640 132" class="viz-svg">
      ${["Combinators","Generics","Patterns","Continuations","Layering","Propagation"].map((d,x)=>{let h=18+x*102;return`<rect x="${h}" y="30" width="92" height="72" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>
            <text x="${h+46}" y="70" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">${d}</text>`}).join("")}
    </svg>
  </div>`}var ie=e=>document.querySelector(e),l=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),At,re,Tt,ue,W,fe,it=new Set,u=qe(),Z="map",C="lesson",O="",me=0,De=!1,Ze="",ke=null,M=null,_=null,Q=0,K=!1,Oe=!1,Ie=!1,ze=[!1,!1,!1],rt="",we="2",J=Mt(),zt=0,ne=null,_e=0;function We(e,t){if(typeof Worker>"u"){let a=t?ft(t)+`
`:"";return Promise.resolve(yt(a+e,15e4))}let s=++_e;return new Promise(a=>{ne||(ne=new Worker("worker.js"));let d=window.setTimeout(()=>{ne?.terminate(),ne=null,s===_e&&a({value:"",output:"",frames:[],steps:15e4,error:"Step limit exceeded (timeout)"})},2500);ne.onmessage=x=>{window.clearTimeout(d),s===_e&&a(x.data)},ne.onerror=x=>{window.clearTimeout(d),ne?.terminate(),ne=null,s===_e&&a({value:"",output:"",frames:[],steps:0,error:x.message||"Worker error"})},ne.postMessage({source:e,chapter:t,limit:15e4})})}function p(e){return At[e]?.[u.lang]??e}function P(e,t){return u.lang===1?e:t}function de(e){let t=ie("#notice");t.textContent=e,t.classList.add("show"),window.clearTimeout(zt),zt=window.setTimeout(()=>t.classList.remove("show"),4200)}function j(){q.configure({music:u.music,sfx:u.sfx,volume:u.volume,wing:u.wing}),Et(u).catch(()=>{})}function ce(e,t){e.includes(t)||e.push(t)}function Ne(e){return re.sections.filter(t=>t.chapter===e)}function He(e){return Object.keys(W).filter(t=>W[t].section===e&&W[t].kind!=="evolution").sort((t,s)=>t.localeCompare(s,void 0,{numeric:!0}))}function Ae(e){let t="E"+e;return W[t]?t:null}function Bt(){return re.sections.find(e=>e.id===u.section)??re.sections[0]}function Te(){return Z==="warmup"?"warmup:"+fe[me].id:Z==="sandbox"?"sandbox:"+we:C==="lesson"?"demo:"+u.section:C==="evolution"?"ex:"+(Ae(u.wing)??""):"ex:"+O}function Ot(){if(Z==="warmup")return fe[me].starter;if(Z==="sandbox")return ue[Ne(we)[0]?.id??"2.1"]?.demo??"(+ 1 2)";if(C==="lesson")return ue[u.section]?.demo??"(+ 1 2)";if(C==="evolution"){let e=Ae(u.wing);return e?W[e].starter:""}return W[O]?.starter??""}function at(){return u.drafts[Te()]??Ot()}function tt(e,t,s){if(!xe(u,e)){q.play("error"),de(p("lockedWing"));return}u.wing=e;let a=Ne(e);u.section=t&&a.some(d=>d.id===t)?t:a[0].id,Z="wing",ke=null,M=null,_=null,Q=0,K=!1,Oe=!1,ze=[!1,!1,!1],s&&W[s]?W[s].kind==="evolution"?(C="evolution",O=s):Fe(u,u.section)?(C="exercises",O=s):(C="lesson",O=s,de(p("lockedExercises"))):(C="lesson",O=He(u.section)[0]??""),q.play("page"),j(),V(),window.scrollTo(0,0)}function Nt(){document.documentElement.lang=u.lang===1?"en":"zh-CN",document.title=p("title"),ie("header").innerHTML=`
    <div class="brand" data-act="nav:map" role="button" tabindex="0">
      <img src="icon.svg" alt="" width="34" height="34"/>
      <div>
        <div class="brand-title">${l(p("title"))}</div>
        <div class="brand-sub">${l(p("subtitle"))}</div>
      </div>
    </div>
    <nav class="main-nav">
      <button type="button" data-act="nav:map" class="${Z==="map"?"active":""}">${l(p("navMap"))}</button>
      <button type="button" data-act="nav:warmup" class="${Z==="warmup"?"active":""}">${l(p("navWarmup"))}</button>
      <button type="button" data-act="nav:catalog" class="${Z==="catalog"?"active":""}">${l(p("navCatalog"))}</button>
      <button type="button" data-act="nav:sandbox" class="${Z==="sandbox"?"active":""}">${l(p("navSandbox"))}</button>
    </nav>
    <div class="tool-bar">
      <button type="button" class="chip ${u.free?"chip-free":""}" data-act="toggle:free">${l(p(u.free?"modeFree":"modeStory"))}</button>
      <button type="button" data-act="toggle:lang">${l(p("langToggle"))}</button>
      <button type="button" data-act="toggle:tips">${l(p(u.tips?"hideHelp":"help"))}</button>
      <button type="button" data-act="open:settings">&#9881; ${l(p("settings"))}</button>
    </div>`}function Ht(){let e=ct(u,re,W),t=(s,a,d)=>`<div class="meter"><span>${l(d)}</span><b>${s} / ${a}</b><progress value="${s}" max="${a}"></progress></div>`;ie("footer").innerHTML=`
    <div class="meters">
      ${t(e.wingsCleared,e.wingsTotal,p("metricWings"))}
      ${t(e.sectionsRead,e.sectionsTotal,p("metricLessons"))}
      ${t(e.bookDone,e.bookTotal,p("metricBookEx"))}
      ${t(e.autoMastered,e.autoTotal,p("metricAuto"))}
      ${t(e.originalsDone,e.originalsTotal,p("metricOriginals"))}
    </div>
    <a class="credits-link" href="credits.txt" target="_blank" rel="noopener">${l(p("credits"))} &#8599;</a>`}function st(e,t,s=[]){let a=[1,0,2].map(c=>{let f=c===1?"readerEn":c===0?"readerZh":"readerBoth";return`<button type="button" class="viz-btn ${u.reader===c?"active":""}" data-act="reader:${c}">${l(p(f))}</button>`}).join(""),d=s.map(c=>Tt[c]).filter(c=>c&&c.dataUrl).map(c=>`<figure class="book-fig"><img src="${c.dataUrl}" alt="${l(c.captionEn)}"/><figcaption>${l(P(c.captionEn,c.captionZh))}</figcaption></figure>`).join(""),x=c=>c.split(/\n\n+/).map(f=>f.startsWith("### ")?`<h4>${l(f.slice(4))}</h4>`:`<p>${l(f)}</p>`).join(""),h=u.reader===1?`<div class="reader-col">${x(e)}</div>`:u.reader===0?`<div class="reader-col">${x(t)}</div>`:`<div class="reader-split"><div class="reader-col">${x(e)}</div><div class="reader-col">${x(t)}</div></div>`;return`
    <details class="book-drawer" ${Ie?"open":""}>
      <summary data-act="toggle:drawer">${l(p("bookDrawer"))}</summary>
      <div class="reader-bar">
        <div class="viz-controls">${a}</div>
        <div class="mt-note">${l(p("mtNotice"))}</div>
      </div>
      ${d}
      ${h}
    </details>`}function Ce(e,t){let s=at(),a=Oe&&M&&M.frames.length?`<div class="trace-box"><b>${l(p("traceToggle"))} (${M.steps} steps, showing first ${M.frames.length}):</b><pre>${l(M.frames.slice(0,60).join(`
`))}</pre></div>`:"",d=M?`<div class="output-box ${M.error?"is-err":"is-ok"}">
         <div><b>${M.error?"Error:":"Result:"}</b> <code>${l(M.error??M.value)}</code> <span class="steps-tag">(${M.steps} steps)</span></div>
         ${M.output?`<pre class="stdout">${l(M.output)}</pre>`:""}
         ${M.error?`<div class="advice-line">${l(p(lt(M.error)))}</div>`:""}
       </div>`:"",x=_?`<div class="grade-banner ${_.ok?"is-ok":"is-err"}">
         <b>${l(_.text)}</b>
         ${_.expected?`<div class="grade-diff">Expected: <code>${l(_.expected)}</code> | Got: <code>${l(_.actual??"")}</code></div>`:""}
       </div>`:"";return`
    <div class="editor-panel">
      <div class="editor-head">
        <span class="prelude-badge">Scheme Sandbox &middot; Ch ${l(e)} Prelude</span>
        <div class="editor-actions">
          <button type="button" class="btn-primary" data-act="run">${l(p("runCode"))}</button>
          ${t?`<button type="button" class="btn-gold" data-act="grade">${l(p("gradeCode"))}</button>`:""}
          <button type="button" data-act="reset-code">${l(p("resetCode"))}</button>
          <button type="button" data-act="toggle:trace">${l(p("traceToggle"))}</button>
        </div>
      </div>
      <textarea id="code-editor" spellcheck="false" rows="8">${l(s)}</textarea>
      ${x}
      ${d}
      ${a}
    </div>`}function Kt(){let e={};for(let f of Ge)e[f]=p(`wing${f}Name`);let t=u.wing,s=xe(u,t),a=ae(u,t),d=Ue[t]??[],x=Ne(t),h=d.map(f=>{let b=u.mastered.includes(f);return`<span class="gate-chip ${b?"done":""}">${b?"&#10003;":"&#9675;"} ${l(f)}</span>`}).join(""),c=x.map(f=>{let b=ue[f.id],w=u.microsPassed.includes(f.id),E=He(f.id).length;return`<button type="button" class="sec-pill ${w?"done":""}" data-act="open-sec:${l(f.id)}">
        <span>${w?"&#10003; ":""}${l(P(b.titleEn,b.titleZh))}</span>
        <small>${E?E+" ex":"concept"}</small>
      </button>`}).join("");return`
    ${u.tips?`<div class="mentor-bar"><b>&#10022; Mentor:</b> ${l(p("mentorWelcome"))}</div>`:""}
    <div class="map-layout">
      <div class="castle-stage">
        ${Vt(u,e)}
        <div class="warmup-strip">
          <button type="button" class="btn-gold" data-act="nav:warmup">&#9733; ${l(p("startWarmup"))} (${u.warmupDone.length}/${fe.length})</button>
          <button type="button" class="btn-primary" data-act="enter-wing:${l(t)}">${l(p("enterWing"))} &rarr;</button>
        </div>
      </div>
      <aside class="wing-card">
        <div class="wing-card-head">
          <span class="status-pill ${a?"done":s?"open":"locked"}">${l(p(a?"statusMastered":s?"statusOpen":"statusLocked"))}</span>
          <h2>${l(p(`wing${t}Name`))}</h2>
          <p>${l(p(`wing${t}Desc`))}</p>
        </div>
        ${d.length?`<div class="gates-box"><b>Main Quests to Unlock Next Wing:</b><div class="gate-list">${h}</div></div>`:""}
        <div class="sec-list">${c}</div>
        <button type="button" class="btn-primary full-w" data-act="enter-wing:${l(t)}">${l(p("enterWing"))} &rarr;</button>
      </aside>
    </div>`}function Gt(){let e=fe[me],t=u.warmupDone.includes(e.id),s=fe.map((d,x)=>`<button type="button" class="tab-pill ${x===me?"active":""} ${u.warmupDone.includes(d.id)?"done":""}" data-act="warmup-idx:${x}">
          ${u.warmupDone.includes(d.id)?"&#10003; ":""}${x+1}. ${l(P(d.titleEn,d.titleZh))}
        </button>`).join(""),a=e.predictChoices.map((d,x)=>`<button type="button" class="choice-btn" data-act="warmup-predict:${x}"><code>${l(d)}</code></button>`).join("");return`
    <div class="warmup-layout">
      <div class="rail">${s}</div>
      <section class="stage-card">
        <span class="status-pill ${t?"done":"open"}">${l(p(t?"statusMastered":"statusOpen"))}</span>
        <h2>${l(P(e.titleEn,e.titleZh))}</h2>
        <p class="lead">${l(P(e.introEn,e.introZh))}</p>
        <div class="micro-card">
          <h3>Step 1: Predict Before Running</h3>
          <pre class="code-box">${l(e.demo)}</pre>
          <div class="choice-row">${a}</div>
          ${Ze?`<p class="micro-msg ${De?"is-ok":"is-err"}">${l(Ze)}</p>`:""}
        </div>
        <div class="micro-card">
          <h3>Step 2: Cast Your Own Spell</h3>
          <p>${l(P(e.promptEn,e.promptZh))}</p>
          ${Ce("1",!0)}
          <div class="hint-row">
            <button type="button" data-act="warmup-hint">${l(p("hintBtn"))}</button>
            <button type="button" data-act="toggle:solution">${l(p(K?"hideSolution":"showSolution"))}</button>
          </div>
          ${Q>0?`<div class="hint-box">${l(P(e.hintEn,e.hintZh))}</div>`:""}
          ${K?`<pre class="sol-box">${l(e.solution)}</pre>`:""}
        </div>
      </section>
    </div>`}function Ct(e){let t=W[e];if(!t)return"<p>No exercises in this section.</p>";let s=u.done.includes(e),a=u.mastered.includes(e),d=t.kind==="auto"?"badgeAuto":t.kind==="design"?"badgeDesign":t.kind==="original"?"badgeOriginal":"badgeEvolution",x=`diff${t.difficulty}`,c=re.sections.find(w=>w.exercises[e])?.exercises[e];if(t.kind==="design"){let E=P((t.rubricEn??[]).join(`
`),(t.rubricZh??[]).join(`
`)).split(`
`).map((A,ge)=>`<label class="rubric-item"><input type="checkbox" data-rubric="${ge}" ${ze[ge]?"checked":""}/> <span>${l(A)}</span></label>`).join(""),D=u.notes[e]??"";return`
      <div class="ex-header">
        <span class="kind-badge ${t.kind}">${l(p(d))}</span>
        <span class="diff-badge d${t.difficulty}">${l(p(x))}</span>
        <span class="status-pill ${s?"done":"open"}">${l(p(s?"statusDone":"statusOpen"))}</span>
      </div>
      <h3>${l(e)} &middot; ${l(P(t.titleEn,t.titleZh))}</h3>
      <p class="lead">${l(P(t.storyEn,t.storyZh))}</p>
      ${Ce(t.chapter,!1)}
      <div class="rubric-box">
        <p><b>${l(p("rubricPrompt"))}</b></p>
        ${E}
        <textarea id="design-note" rows="3" placeholder="Write your key architectural takeaway...">${l(D)}</textarea>
        <div class="hint-row">
          <button type="button" class="btn-gold" data-act="complete-design">${l(p("completeDesign"))}</button>
          <button type="button" data-act="toggle:solution">${l(p(K?"hideSolution":"showSolution"))}</button>
        </div>
        ${K?`<div class="hint-box"><b>Architectural Notes:</b> ${l(P(t.discussionEn??"",t.discussionZh??""))}</div>`:""}
      </div>
      ${c?st(c.textEn,c.textZh):""}`}let f=u.lang===1?t.hintsEn??[]:t.hintsZh??[],b=f.slice(0,Q).map((w,E)=>`<div class="hint-box"><b>${l(p("hintBtn"))} ${E+1}:</b> ${l(w)}</div>`).join("");return`
    <div class="ex-header">
      <span class="kind-badge ${t.kind}">${l(p(d))}</span>
      <span class="diff-badge d${t.difficulty}">${l(p(x))}</span>
      <span class="status-pill ${a?"done":"open"}">${l(p(a?"statusMastered":"statusOpen"))}</span>
    </div>
    <h3>${l(e)} &middot; ${l(P(t.titleEn,t.titleZh))}</h3>
    <p class="lead">${l(P(t.storyEn,t.storyZh))}</p>
    <div class="contract-line"><b>Test Harness:</b> <code>${l(t.test??"")}</code> &rArr; <code>${l(t.expected??"")}</code></div>
    ${Ce(t.chapter,!0)}
    <div class="hint-row">
      <button type="button" data-act="next-hint">${l(p("hintBtn"))} (${Math.min(Q,f.length)}/${f.length})</button>
      <button type="button" data-act="toggle:solution">${l(p(K?"hideSolution":"showSolution"))}</button>
    </div>
    ${b}
    ${K?`<pre class="sol-box">${l(t.solution??"")}</pre>`:""}
    ${c?st(c.textEn,c.textZh):""}`}function Ut(){let e=Bt(),t=ue[e.id],s=Ne(u.wing),a=He(e.id),d=Ae(u.wing),x=Fe(u,e.id),h=s.map(b=>{let w=ue[b.id],E=u.microsPassed.includes(b.id);return`<button type="button" class="tab-pill ${b.id===e.id&&C!=="evolution"?"active":""} ${E?"done":""}" data-act="pick-sec:${l(b.id)}">
        ${E?"&#10003; ":""}${l(P(w.titleEn,w.titleZh))}
      </button>`}).join(""),c=d?`<button type="button" class="tab-pill evo-pill ${C==="evolution"?"active":""} ${u.mastered.includes(d)?"done":""}" data-act="pick-evo:${l(d)}">
        &#9889; ${l(p("tabEvolution"))} (${l(d)})
      </button>`:"",f="";if(C==="lesson"){let b=(u.lang===1?t.takeawaysEn:t.takeawaysZh).map(E=>`<li>${l(E)}</li>`).join(""),w=u.demosRun.includes(e.id);f=`
      <p class="lead">${l(P(t.summaryEn,t.summaryZh))}</p>
      <ul class="takeaways">${b}</ul>
      ${Lt(u.wing,J,u.lang)}
      <div class="demo-block">
        <div class="demo-head"><b>Interactive Book Example</b> ${w?'<span class="status-pill done">&#10003; Ran</span>':""}</div>
        ${Ce(e.chapter,!1)}
      </div>
      <div class="next-row">
        <button type="button" class="btn-gold" data-act="tab:micro">${l(p("tabMicro"))} &rarr;</button>
      </div>
      ${st(e.textEn,e.textZh,e.figures)}`}else if(C==="micro"){let b=t.micro,w=u.microsPassed.includes(e.id),E=b.choices.map((D,A)=>`<button type="button" class="choice-btn" data-act="micro-ans:${A}"><code>${l(D)}</code></button>`).join("");f=`
      <div class="micro-card">
        <span class="status-pill ${w?"done":"open"}">${l(p(w?"statusMastered":"statusOpen"))}</span>
        <h3>${l(P(b.promptEn,b.promptZh))}</h3>
        <pre class="code-box">${l(t.demo)}</pre>
        <div class="choice-row">${E}</div>
        ${ke?`<p class="micro-msg ${ke.ok?"is-ok":"is-err"}">${l(ke.text)}</p>`:""}
        ${w&&a.length?`<div class="next-row"><button type="button" class="btn-gold" data-act="tab:exercises">${l(p("tabExercises"))} (${a.length}) &rarr;</button></div>`:""}
      </div>`}else C==="exercises"?x?a.length?(a.includes(O)||(O=a[0]),f=`<div class="ex-chip-bar">${a.map(w=>{let E=u.done.includes(w);return`<button type="button" class="ex-chip ${w===O?"active":""} ${E?"done":""}" data-act="pick-ex:${l(w)}">${E?"&#10003; ":""}${l(w)}</button>`}).join("")}</div>${Ct(O)}`):f='<div class="lock-card"><p>This section is conceptual (0 exercises). Continue to the next section or Wing Evolution Trial!</p></div>':f=`<div class="lock-card"><p>${l(p("lockedExercises"))}</p><button type="button" class="btn-primary" data-act="tab:lesson">${l(p("tabLesson"))}</button></div>`:C==="evolution"&&d&&(f=Ct(d));return`
    ${u.tips?`<div class="mentor-bar"><b>&#10022; Mentor:</b> ${l(p(C==="exercises"||C==="evolution"?"mentorExercise":"mentorLesson"))}</div>`:""}
    <div class="wing-layout">
      <aside class="rail">
        <div class="rail-title">${l(p(`wing${u.wing}Name`))}</div>
        ${h}
        ${c}
      </aside>
      <section class="stage-card">
        <div class="stage-top">
          <h2>${l(P(t.titleEn,t.titleZh))}</h2>
          <div class="step-tabs">
            <button type="button" class="${C==="lesson"?"active":""}" data-act="tab:lesson">${l(p("tabLesson"))}</button>
            <button type="button" class="${C==="micro"?"active":""}" data-act="tab:micro">${l(p("tabMicro"))}</button>
            <button type="button" class="${C==="exercises"?"active":""}" data-act="tab:exercises">${l(p("tabExercises"))} (${a.length})</button>
            ${d?`<button type="button" class="${C==="evolution"?"active":""}" data-act="tab:evolution">${l(p("tabEvolution"))}</button>`:""}
          </div>
        </div>
        ${f}
      </section>
    </div>`}function Ft(){let e=rt.trim().toLowerCase(),t=re.sections.map(s=>{let a=ue[s.id],d=Object.keys(W).filter(c=>W[c].section===s.id).sort((c,f)=>c.localeCompare(f,void 0,{numeric:!0}));if(!(!e||s.id.toLowerCase().includes(e)||a.titleEn.toLowerCase().includes(e)||a.titleZh.toLowerCase().includes(e)||d.some(c=>c.toLowerCase().includes(e)||W[c].titleEn.toLowerCase().includes(e)||W[c].titleZh.toLowerCase().includes(e))))return"";let h=d.map(c=>{let f=W[c],b=u.done.includes(c);return`<button type="button" class="cat-ex ${f.kind==="original"?"orig":f.kind==="evolution"?"evo":f.kind==="design"?"des":"auto"} ${b?"done":""}" data-act="jump-ex:${l(s.chapter)}:${l(s.id)}:${l(c)}">${b?"&#10003; ":""}${l(c)} &middot; ${l(P(f.titleEn,f.titleZh))}</button>`}).join("");return`<div class="cat-row">
        <div class="cat-sec">
          <button type="button" class="cat-sec-btn" data-act="open-sec:${l(s.id)}">${l(P(a.titleEn,a.titleZh))}</button>
          <small>${s.subsections.length} subsections &middot; ${Object.keys(s.exercises).length} book ex</small>
        </div>
        <div class="cat-chips">${h||"<span class='muted'>Concept section</span>"}</div>
      </div>`}).join("");return`
    <div class="catalog-card">
      <div class="catalog-head">
        <h2>${l(p("navCatalog"))}</h2>
        <input id="cat-search" type="search" value="${l(rt)}" placeholder="Search chapter, section, or exercise (e.g. 4.10, amb, trie)..."/>
      </div>
      <div class="cat-list">${t}</div>
    </div>`}function Jt(){let e=["1","2","3","4","5","6","7","8"].map(t=>`<option value="${t}" ${we===t?"selected":""}>Chapter ${t} Prelude</option>`).join("");return`
    <div class="stage-card">
      <div class="sandbox-head">
        <h2>${l(p("navSandbox"))}</h2>
        <select id="sandbox-prelude">${e}</select>
      </div>
      <p class="lead">Experiment freely with the extended SDF Scheme runtime: combinators, generic dispatch, pattern matching, unification, call/cc, amb, layering, and propagators.</p>
      ${Ce(we,!1)}
    </div>`}function nt(){let e=ie("#settings-dialog");e.innerHTML=`
    <div class="dlg-box">
      <h3>${l(p("settings"))}</h3>
      <div class="dlg-row">
        <button type="button" data-act="toggle:music">${l(p(u.music?"bgmOn":"bgmOff"))}</button>
        <button type="button" data-act="toggle:sfx">${l(p(u.sfx?"sfxOn":"sfxOff"))}</button>
      </div>
      <label class="vol-row">${l(p("volume"))}: <input id="vol-slider" type="range" min="0" max="1" step="0.05" value="${u.volume}"/></label>
      <div class="dlg-row">
        <button type="button" data-act="export-save">${l(p("exportSave"))}</button>
        <label class="file-btn">${l(p("importSave"))}<input id="import-file" type="file" accept="application/json" hidden/></label>
      </div>
      <div class="dlg-row">
        <button type="button" class="btn-danger" data-act="reset-save">${l(p("resetSave"))}</button>
        <button type="button" class="btn-primary" data-act="close:settings">${l(p("close"))}</button>
      </div>
    </div>`}function V(){Nt();let e=ie("main");Z==="map"?e.innerHTML=Kt():Z==="warmup"?e.innerHTML=Gt():Z==="wing"?e.innerHTML=Ut():Z==="catalog"?e.innerHTML=Ft():e.innerHTML=Jt(),Ht()}async function Yt(){q.play("cast");let e=document.querySelector("#code-editor"),t=e?e.value:at();u.drafts[Te()]=t;let s=Z==="warmup"?"1":Z==="sandbox"?we:C==="evolution"?u.wing:Bt().chapter;M=await We(t,s),_=null,!M.error&&Z==="wing"&&C==="lesson"?(ce(u.demosRun,u.section),q.play("success")):M.error&&q.play("error"),j(),V()}async function Qt(){q.play("cast");let e=document.querySelector("#code-editor"),t=e?e.value:at();if(u.drafts[Te()]=t,Z==="warmup"){let c=fe[me];if(c.cases){for(let[w,E,D]of c.cases){let A=await We(`(define ${w} ${E})
${t}`,"1");if(M=A,A.error||A.value!==D){_={ok:!1,text:p("failMsg"),expected:D,actual:A.error??A.value},q.play("error"),j(),V();return}}_={ok:!0,text:p("passMsg")},ce(u.warmupDone,c.id),q.play("success"),j(),V();return}let f=await We(`${t}
${c.test??""}`,"1");M=f;let b=!f.error&&f.value===c.expected;_=b?{ok:!0,text:p("passMsg")}:{ok:!1,text:p("failMsg"),expected:c.expected,actual:f.error??f.value},b?(ce(u.warmupDone,c.id),q.play("success")):q.play("error"),j(),V();return}let s=C==="evolution"?Ae(u.wing)??"":O,a=W[s];if(!a||a.kind==="design")return;let d=ae(u,a.chapter),x=await We(`${t}
${a.test??""}`,a.chapter);if(M=x,!x.error&&x.value===a.expected){ce(u.mastered,s),ce(u.done,s),_={ok:!0,text:p("passMsg")};let c=ae(u,a.chapter);q.play(!d&&c?"unlock":"success"),(Je(s)||a.kind==="evolution")&&de(p("passMsg"))}else _={ok:!1,text:p("failMsg"),expected:a.expected,actual:x.error??x.value},q.play("error");j(),V()}function Xt(e){if(q.unlock(),e.startsWith("nav:")){Z=e.slice(4),M=null,_=null,Q=0,K=!1,q.play("page"),V();return}if(e==="toggle:free"){u.free=!u.free,q.play("gear"),j(),V();return}if(e==="toggle:lang"){u.lang=u.lang===1?0:1,q.play("page"),j(),V();return}if(e==="toggle:tips"){u.tips=!u.tips,j(),V();return}if(e==="open:settings"){nt(),ie("#settings-dialog").showModal();return}if(e==="close:settings"){ie("#settings-dialog").close();return}if(e==="toggle:music"){u.music=!u.music,j(),nt();return}if(e==="toggle:sfx"){u.sfx=!u.sfx,j(),nt();return}if(e==="export-save"){St("sdf-conservatory-save.json",u),de(p("saveExported"));return}if(e==="reset-save"){u=qe(),j(),ie("#settings-dialog").close(),Z="map",V();return}if(e.startsWith("enter-wing:")){tt(e.slice(11));return}if(e.startsWith("open-sec:")){let t=e.slice(9),s=re.sections.find(a=>a.id===t);s&&tt(s.chapter,s.id);return}if(e.startsWith("pick-sec:")){u.section=e.slice(9),C="lesson",O=He(u.section)[0]??"",ke=null,M=null,_=null,Q=0,K=!1,q.play("page"),j(),V();return}if(e.startsWith("pick-evo:")){C="evolution",O=e.slice(9),M=null,_=null,Q=0,K=!1,q.play("shift"),V();return}if(e.startsWith("tab:")){C=e.slice(4),M=null,_=null,Q=0,K=!1,C==="evolution"?(O=Ae(u.wing)??"",q.play("shift")):q.play("page"),V();return}if(e.startsWith("pick-ex:")){O=e.slice(8),M=null,_=null,Q=0,K=!1,ze=[!1,!1,!1],q.play("page"),V();return}if(e.startsWith("jump-ex:")){let[,t,s,a]=e.split(":");tt(t,s,a);return}if(e.startsWith("reader:")){u.reader=Number(e.slice(7)),Ie=!0,j(),V();return}if(e==="toggle:drawer"){Ie=!Ie;return}if(e==="toggle:trace"){Oe=!Oe,V();return}if(e==="toggle:solution"){K=!K,V();return}if(e==="next-hint"||e==="warmup-hint"){Q++,q.play("page"),V();return}if(e==="reset-code"){delete u.drafts[Te()],M=null,_=null,j(),V();return}if(e==="run"){Yt();return}if(e==="grade"){Qt();return}if(e.startsWith("micro-ans:")){let t=Number(e.slice(10)),s=ue[u.section].micro,a=t===s.answer;ke={ok:a,text:P(s.explainEn,s.explainZh)},a?(ce(u.microsPassed,u.section),ce(u.demosRun,u.section),q.play("success")):q.play("error"),j(),V();return}if(e.startsWith("warmup-idx:")){me=Number(e.slice(11)),De=!1,Ze="",M=null,_=null,Q=0,K=!1,q.play("page"),V();return}if(e.startsWith("warmup-predict:")){let t=Number(e.slice(15)),s=fe[me];De=t===s.predictAnswer,Ze=P(s.predictExplainEn,s.predictExplainZh),q.play(De?"success":"error"),V();return}if(e==="complete-design"){let s=document.querySelector("#design-note")?.value.trim()??"";if(!ze.every(Boolean)||s.length<4){q.play("error"),de(p("rubricPrompt"));return}u.notes[O]=s,ce(u.done,O),q.play("success"),de(p("passMsg")),j(),V()}}function en(e){q.play("gear"),e.startsWith("comb:")?J.combMode=e.slice(5):e.startsWith("trie:")?J.trieKey=e.slice(5):e.startsWith("amb:")?J.ambStep=Number(e.slice(4)):e==="layer:unit"?J.layerUnits=!J.layerUnits:e==="layer:support"?J.layerSupport=!J.layerSupport:e==="prop:narrow"?J.propB=[5,6]:e==="prop:conflict"?J.propB=[9,11]:e==="prop:reset"&&(J.propA=[4,7],J.propB=[6,9]),V()}function tn(){document.addEventListener("click",e=>{let t=e.target;if(!t)return;let s=t.closest("[data-act]");if(s){Xt(s.dataset.act);return}let a=t.closest("[data-viz]");if(a){en(a.dataset.viz);return}let d=t.closest("[data-wing]");if(d){let x=d.dataset.wing;u.wing=x,q.play("page"),j(),V()}}),document.addEventListener("input",e=>{let t=e.target;if(t)if(t.id==="code-editor")u.drafts[Te()]=t.value;else if(t.id==="cat-search"){rt=t.value,V();let s=document.querySelector("#cat-search");s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))}else t.id==="vol-slider"?(u.volume=Number(t.value),j()):t.id==="design-note"&&(u.notes[O]=t.value)}),document.addEventListener("change",e=>{let t=e.target;if(t){if(t.dataset.rubric!==void 0)ze[Number(t.dataset.rubric)]=t.checked;else if(t.id==="sandbox-prelude")we=t.value,M=null,V();else if(t.id==="import-file"){let s=t.files?.[0];if(!s)return;s.text().then(a=>{try{u=Ye(JSON.parse(a),it,W),j(),ie("#settings-dialog").close(),de(p("saveImported")),V()}catch{de(p("saveImportErr"))}})}}})}async function nn(){let[e,t,s,a,d,x]=await Promise.all(["labels.json","book.json","figures.json","lessons.json","exercises.json","warmup.json"].map(h=>fetch(h).then(c=>c.json())));At=e,re=t,Tt=s,ue=a,W=d,fe=x,it=new Set(re.sections.map(h=>h.id));try{let h=await $t();h&&(u=Ye(h,it,W))}catch{u=qe()}q.configure({music:u.music,sfx:u.sfx,volume:u.volume,wing:u.wing}),tn(),V(),"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("sw.js").catch(()=>{})}nn();})();
