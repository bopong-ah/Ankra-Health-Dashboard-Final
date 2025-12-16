module.exports = {

"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/reflect-metadata [external] (reflect-metadata, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("reflect-metadata", () => require("reflect-metadata"));

module.exports = mod;
}}),
"[externals]/typeorm [external] (typeorm, esm_import)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
const mod = await __turbopack_context__.y("typeorm");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
const mod = await __turbopack_context__.y("@swc/helpers/_/_ts_decorate");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
const mod = await __turbopack_context__.y("@swc/helpers/_/_ts_metadata");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "TimestampedEntity": ()=>TimestampedEntity
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
class TimestampedEntity extends __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["BaseEntity"] {
    createdWhen;
    touchedWhen;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["CreateDateColumn"])({
        name: 'created_when'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof Date === "undefined" ? Object : Date)
], TimestampedEntity.prototype, "createdWhen", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["UpdateDateColumn"])({
        name: 'touched_when'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof Date === "undefined" ? Object : Date)
], TimestampedEntity.prototype, "touchedWhen", void 0);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/User.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "User": ()=>User
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class User extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    email;
    lastLogin;
    userInfo;
    biometrics;
    healthScores;
    recommendations;
    questionnaires;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], User.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        unique: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Index"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], User.prototype, "email", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'last_login',
        type: 'datetime',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], User.prototype, "lastLogin", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToOne"])("UserInfo", "user"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof UserInfo === "undefined" ? Object : UserInfo)
], User.prototype, "userInfo", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToMany"])("UserBiometric", "user"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Array)
], User.prototype, "biometrics", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToMany"])("HealthScore", "user"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Array)
], User.prototype, "healthScores", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToMany"])("UserRecommendations", "user"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Array)
], User.prototype, "recommendations", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToMany"])("UserQuestionnaire", "user"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Array)
], User.prototype, "questionnaires", void 0);
User = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('users')
], User);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/UserInfo.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "UserInfo": ()=>UserInfo
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class UserInfo extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    userId;
    user;
    firstName;
    lastName;
    dateOfBirth;
    race;
    gender;
    ethnicity;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserInfo.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'user_id',
        unique: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Index"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserInfo.prototype, "userId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToOne"])("User", "userInfo"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["JoinColumn"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof User === "undefined" ? Object : User)
], UserInfo.prototype, "user", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'first_name',
        length: 100
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserInfo.prototype, "firstName", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'last_name',
        length: 100
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserInfo.prototype, "lastName", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'date_of_birth',
        type: 'date'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof Date === "undefined" ? Object : Date)
], UserInfo.prototype, "dateOfBirth", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserInfo.prototype, "race", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        default: 'Prefer not to say'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserInfo.prototype, "gender", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        default: 'Prefer not to say'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserInfo.prototype, "ethnicity", void 0);
UserInfo = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('user_info')
], UserInfo);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/HealthScore.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "HealthScore": ()=>HealthScore
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class HealthScore extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    userId;
    user;
    documentId;
    // Score components
    glucoseControl;
    lipidProfile;
    bloodPressure;
    bodyComposition;
    lifestyleFactors;
    overallScore;
    assessmentSummary;
    // Additional scores
    ahs;
    cbs;
    lqs;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthScore.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthScore.prototype, "userId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["ManyToOne"])("User", "healthScores"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["JoinColumn"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof User === "undefined" ? Object : User)
], HealthScore.prototype, "user", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'document_id',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], HealthScore.prototype, "documentId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'glucose_control',
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "glucoseControl", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'lipid_profile',
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "lipidProfile", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'blood_pressure',
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "bloodPressure", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'body_composition',
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "bodyComposition", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'lifestyle_factors',
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "lifestyleFactors", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'overall_score',
        type: 'int'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "overallScore", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'assessment_summary',
        type: 'text',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "assessmentSummary", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "ahs", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "cbs", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'int',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], HealthScore.prototype, "lqs", void 0);
HealthScore = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('health_scores'),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Index"])([
        'userId',
        'createdWhen'
    ])
], HealthScore);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/UserQuestionnaire.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "UserQuestionnaire": ()=>UserQuestionnaire
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class UserQuestionnaire extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    userId;
    user;
    documentId;
    progress;
    // Health assessment
    myHealth;
    healthNow;
    myPain;
    physicalTiredness;
    // Activity
    walkMile;
    shortnessBreath;
    walkDays;
    moderateActivity;
    sittingHours;
    // Nutrition
    fruitVegServings;
    fastFood;
    readLabels;
    // Sleep
    sleepQuality;
    sleepHours;
    sleepTrouble;
    // Mental health
    stressLevel;
    depression;
    emotionalSupport;
    // Substance use
    smokingStatus;
    alcoholFrequency;
    drugUse;
    // Social determinants
    financialDifficulty;
    healthcareAccess;
    transportationIssues;
    // Medical history
    chronicIllnesses;
    hospitalizationHistory;
    healthStory;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserQuestionnaire.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserQuestionnaire.prototype, "userId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["ManyToOne"])("User", "questionnaires"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["JoinColumn"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof User === "undefined" ? Object : User)
], UserQuestionnaire.prototype, "user", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'document_id',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "documentId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        length: 10,
        default: '0%'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "progress", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'my_health',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "myHealth", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'health_now',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "healthNow", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'my_pain',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "myPain", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'physical_tiredness',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "physicalTiredness", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'walk_mile',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "walkMile", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'shortness_breath',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "shortnessBreath", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'walk_days',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "walkDays", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'moderate_activity',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "moderateActivity", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'sitting_hours',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "sittingHours", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'fruit_veg_servings',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "fruitVegServings", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'fast_food',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "fastFood", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'read_labels',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "readLabels", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'sleep_quality',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "sleepQuality", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'sleep_hours',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "sleepHours", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'sleep_trouble',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "sleepTrouble", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'stress_level',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "stressLevel", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "depression", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'emotional_support',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "emotionalSupport", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'smoking_status',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "smokingStatus", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'alcohol_frequency',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "alcoholFrequency", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'drug_use',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "drugUse", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'financial_difficulty',
        length: 10,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "financialDifficulty", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'healthcare_access',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "healthcareAccess", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'transportation_issues',
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "transportationIssues", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'chronic_illnesses',
        type: 'text',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "chronicIllnesses", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'hospitalization_history',
        type: 'text',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "hospitalizationHistory", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'health_story',
        type: 'text',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserQuestionnaire.prototype, "healthStory", void 0);
UserQuestionnaire = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('user_questionnaires'),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Index"])([
        'userId',
        'createdWhen'
    ])
], UserQuestionnaire);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/UserRecommendations.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "UserRecommendations": ()=>UserRecommendations
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class UserRecommendations extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    userId;
    user;
    recommendationId;
    recNumber;
    title;
    subtitle;
    priority;
    status;
    timeframe;
    steps;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserRecommendations.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserRecommendations.prototype, "userId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["ManyToOne"])("User", "recommendations"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["JoinColumn"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof User === "undefined" ? Object : User)
], UserRecommendations.prototype, "user", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'recommendation_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserRecommendations.prototype, "recommendationId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'rec_number',
        length: 10
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserRecommendations.prototype, "recNumber", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        length: 255
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserRecommendations.prototype, "title", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        length: 500,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserRecommendations.prototype, "subtitle", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        default: 'MEDIUM'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserRecommendations.prototype, "priority", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        default: 'Not Started'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserRecommendations.prototype, "status", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        length: 50,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], UserRecommendations.prototype, "timeframe", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["OneToMany"])("RecommendationStep", "recommendation", {
        cascade: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Array)
], UserRecommendations.prototype, "steps", void 0);
UserRecommendations = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('user_recommendations'),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Index"])([
        'userId',
        'createdWhen'
    ])
], UserRecommendations);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/UserBiometric.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "UserBiometric": ()=>UserBiometric
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class UserBiometric extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    userId;
    user;
    // Cholesterol metrics
    totalCholesterol;
    triglycerides;
    cholHdlRatio;
    hdl;
    ldl;
    nonHdlCholesterol;
    // Blood cell counts
    wbc;
    rbc;
    hemoglobin;
    hematocrit;
    plateletCount;
    // Metabolic markers
    glucose;
    hemoglobinA1c;
    insulin;
    // Kidney function
    bun;
    creatinine;
    egfr;
    // Electrolytes
    sodium;
    potassium;
    chloride;
    // Liver function
    ast;
    alt;
    alkalinePhosphatase;
    // Other markers (simplified - you can add more as needed)
    vitaminD;
    tsh;
    crp;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserBiometric.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], UserBiometric.prototype, "userId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["ManyToOne"])("User", "biometrics"),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["JoinColumn"])({
        name: 'user_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof User === "undefined" ? Object : User)
], UserBiometric.prototype, "user", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'total_cholesterol',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "totalCholesterol", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "triglycerides", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'chol_hdl_ratio',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "cholHdlRatio", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "hdl", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "ldl", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'non_hdl_cholesterol',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "nonHdlCholesterol", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "wbc", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "rbc", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "hemoglobin", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "hematocrit", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'platelet_count',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "plateletCount", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "glucose", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'hemoglobin_a1c',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "hemoglobinA1c", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "insulin", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "bun", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "creatinine", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "egfr", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "sodium", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "potassium", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "chloride", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "ast", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "alt", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'alkaline_phosphatase',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "alkalinePhosphatase", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'vitamin_d',
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "vitaminD", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "tsh", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 6,
        scale: 2,
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Object)
], UserBiometric.prototype, "crp", void 0);
UserBiometric = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('user_biometrics'),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Index"])([
        'userId',
        'createdWhen'
    ])
], UserBiometric);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/HealthMetricsSummary.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "HealthMetricsSummary": ()=>HealthMetricsSummary
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class HealthMetricsSummary extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"] {
    id;
    metricType;
    average;
    min;
    max;
    count;
    calculatedDate;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthMetricsSummary.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'metric_type',
        length: 50
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], HealthMetricsSummary.prototype, "metricType", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 10,
        scale: 2
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthMetricsSummary.prototype, "average", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 10,
        scale: 2
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthMetricsSummary.prototype, "min", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'decimal',
        precision: 10,
        scale: 2
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthMetricsSummary.prototype, "max", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'int'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], HealthMetricsSummary.prototype, "count", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'date',
        nullable: true
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof Date === "undefined" ? Object : Date)
], HealthMetricsSummary.prototype, "calculatedDate", void 0);
HealthMetricsSummary = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('health_metrics_summary')
], HealthMetricsSummary);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/entity/RecommendationSteps.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "RecommendationStep": ()=>RecommendationStep
});
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_decorate [external] (@swc/helpers/_/_ts_decorate, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@swc/helpers/_/_ts_metadata [external] (@swc/helpers/_/_ts_metadata, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
class RecommendationStep extends __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["BaseEntity"] {
    id;
    recommendationId;
    recommendation;
    stepNumber;
    description;
}
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["PrimaryGeneratedColumn"])(),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], RecommendationStep.prototype, "id", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'recommendation_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], RecommendationStep.prototype, "recommendationId", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["ManyToOne"])("UserRecommendations", "steps", {
        onDelete: 'CASCADE'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["JoinColumn"])({
        name: 'recommendation_id'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", typeof UserRecommendations === "undefined" ? Object : UserRecommendations)
], RecommendationStep.prototype, "recommendation", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        name: 'step_number',
        type: 'int'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", Number)
], RecommendationStep.prototype, "stepNumber", void 0);
(0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Column"])({
        type: 'text'
    }),
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_metadata__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_metadata$2c$__esm_import$29$__["_"])("design:type", String)
], RecommendationStep.prototype, "description", void 0);
RecommendationStep = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$swc$2f$helpers$2f$_$2f$_ts_decorate__$5b$external$5d$__$2840$swc$2f$helpers$2f$_$2f$_ts_decorate$2c$__esm_import$29$__["_"])([
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["Entity"])('recommendation_steps')
], RecommendationStep);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/data-source.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "AppDataSource": ()=>AppDataSource
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$reflect$2d$metadata__$5b$external$5d$__$28$reflect$2d$metadata$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/reflect-metadata [external] (reflect-metadata, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/typeorm [external] (typeorm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$User$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/User.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserInfo$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/UserInfo.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthScore$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/HealthScore.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserQuestionnaire$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/UserQuestionnaire.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserRecommendations$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/UserRecommendations.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/UserBiometric.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthMetricsSummary$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/HealthMetricsSummary.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$RecommendationSteps$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/RecommendationSteps.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/TimestampedEntity.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$User$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserInfo$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthScore$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserQuestionnaire$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserRecommendations$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthMetricsSummary$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$RecommendationSteps$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$User$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserInfo$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthScore$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserQuestionnaire$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserRecommendations$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthMetricsSummary$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$RecommendationSteps$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
;
;
const AppDataSource = new __TURBOPACK__imported__module__$5b$externals$5d2f$typeorm__$5b$external$5d$__$28$typeorm$2c$__esm_import$29$__["DataSource"]({
    type: "sqlite",
    database: "ankradb.sql",
    synchronize: true,
    logging: false,
    entities: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$User$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["User"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserInfo$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["UserInfo"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthScore$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["HealthScore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserQuestionnaire$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["UserQuestionnaire"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserRecommendations$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["UserRecommendations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["UserBiometric"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$HealthMetricsSummary$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["HealthMetricsSummary"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$RecommendationSteps$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["RecommendationStep"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$TimestampedEntity$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["TimestampedEntity"]
    ],
    migrations: [],
    subscribers: []
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/database.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "ensureDataSource": ()=>ensureDataSource
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data-source.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
let initializationPromise = null;
async function ensureDataSource() {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AppDataSource"].isInitialized) {
        return;
    }
    if (initializationPromise) {
        return initializationPromise;
    }
    initializationPromise = (async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AppDataSource"].initialize();
        } catch (error) {
            initializationPromise = null;
            throw error;
        }
    })();
    return initializationPromise;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/pages/api/biometrics/panels.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "default": ()=>handler
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data-source.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/UserBiometric.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/database.ts [api] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2e$ts__$5b$api$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2e$ts__$5b$api$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
// These are the reference values sent by Barima.
const REFERENCE_RANGES = {
    totalCholesterol: {
        optimal: [
            150,
            200
        ],
        warning: [
            200,
            240
        ],
        unit: 'mg/dL',
        name: 'Total Cholesterol'
    },
    triglycerides: {
        optimal: [
            50,
            150
        ],
        warning: [
            150,
            200
        ],
        unit: 'mg/dL',
        name: 'Triglycerides'
    },
    hdl: {
        optimal: [
            40,
            100
        ],
        warning: [
            35,
            40
        ],
        unit: 'mg/dL',
        name: 'HDL Cholesterol'
    },
    ldl: {
        optimal: [
            70,
            100
        ],
        warning: [
            100,
            130
        ],
        unit: 'mg/dL',
        name: 'LDL Cholesterol'
    },
    tsh: {
        optimal: [
            0.5,
            4.5
        ],
        warning: [
            4.5,
            10
        ],
        unit: 'µIU/mL',
        name: 'TSH'
    },
    glucose: {
        optimal: [
            70,
            100
        ],
        warning: [
            100,
            126
        ],
        unit: 'mg/dL',
        name: 'Glucose (Fasting)'
    },
    hemoglobinA1c: {
        optimal: [
            4.0,
            5.7
        ],
        warning: [
            5.7,
            6.4
        ],
        unit: '%',
        name: 'Hemoglobin A1c'
    },
    vitaminD: {
        optimal: [
            30,
            80
        ],
        warning: [
            20,
            30
        ],
        unit: 'ng/mL',
        name: 'Vitamin D'
    }
};
function calculateBiomarkerStatus(value, range) {
    const [optimalMin, optimalMax] = range.optimal;
    const [warningMin, warningMax] = range.warning;
    let status;
    let statusText;
    let percentageInRange;
    if (value >= optimalMin && value <= optimalMax) {
        status = 'optimal';
        statusText = 'Optimal';
        percentageInRange = 85;
    } else if (value >= warningMin && value <= warningMax) {
        status = 'warning';
        statusText = 'Needs Improvement';
        percentageInRange = 60;
    } else {
        status = 'concern';
        statusText = 'Immediate Attention';
        percentageInRange = 30;
    }
    return {
        status,
        statusText,
        percentageInRange,
        optimalRange: `${optimalMin}-${optimalMax} ${range.unit}`
    };
}
function createBiomarkerData(value, key) {
    if (value === null || value === undefined) return null;
    const range = REFERENCE_RANGES[key];
    if (!range) return null;
    const statusInfo = calculateBiomarkerStatus(value, range);
    return {
        name: range.name,
        value: value.toFixed(1),
        unit: range.unit,
        ...statusInfo
    };
}
const GET = async (req, res)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["ensureDataSource"])();
        const { userId = 1 } = req.query;
        const biometricRepository = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AppDataSource"].getRepository(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["UserBiometric"]);
        let latestBiometric = await biometricRepository.findOne({
            where: {
                userId: Number(userId)
            },
            order: {
                createdWhen: 'DESC'
            }
        });
        // If no data for requested user, get any available user's data
        if (!latestBiometric) {
            latestBiometric = await biometricRepository.createQueryBuilder('bio').orderBy('bio.createdWhen', 'DESC').getOne();
        }
        if (!latestBiometric) {
            return res.status(404).json({
                error: 'No biometric data found'
            });
        }
        const lipidPanel = [
            createBiomarkerData(latestBiometric.totalCholesterol, 'totalCholesterol'),
            createBiomarkerData(latestBiometric.triglycerides, 'triglycerides'),
            createBiomarkerData(latestBiometric.hdl, 'hdl'),
            createBiomarkerData(latestBiometric.ldl, 'ldl')
        ].filter(Boolean);
        const thyroidPanel = [
            createBiomarkerData(latestBiometric.tsh, 'tsh')
        ].filter(Boolean);
        const metabolicPanel = [
            createBiomarkerData(latestBiometric.glucose, 'glucose'),
            createBiomarkerData(latestBiometric.hemoglobinA1c, 'hemoglobinA1c'),
            createBiomarkerData(latestBiometric.vitaminD, 'vitaminD')
        ].filter(Boolean);
        function calculateOverallStatus(biomarkers) {
            if (biomarkers.length === 0) return {
                status: 'optimal',
                text: 'No Data'
            };
            const concernCount = biomarkers.filter((b)=>b.status === 'concern').length;
            const warningCount = biomarkers.filter((b)=>b.status === 'warning').length;
            if (concernCount > 0) return {
                status: 'concern',
                text: 'Action Required'
            };
            if (warningCount > 0) return {
                status: 'warning',
                text: 'Needs Attention'
            };
            return {
                status: 'optimal',
                text: 'All Optimal'
            };
        }
        return res.status(200).json({
            lipidPanel: {
                biomarkers: lipidPanel,
                overall: calculateOverallStatus(lipidPanel)
            },
            thyroidPanel: {
                biomarkers: thyroidPanel,
                overall: calculateOverallStatus(thyroidPanel)
            },
            metabolicPanel: {
                biomarkers: metabolicPanel,
                overall: calculateOverallStatus(metabolicPanel)
            }
        });
    } catch (error) {
        console.error('Error fetching biometric panels:', error);
        return res.status(500).json({
            error: 'Internal server error'
        });
    }
};
async function handler(req, res) {
    switch(req.method){
        case 'GET':
            await GET(req, res);
            break;
        default:
            res.status(405).json({
                error: 'Method not allowed'
            });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__93068095._.js.map