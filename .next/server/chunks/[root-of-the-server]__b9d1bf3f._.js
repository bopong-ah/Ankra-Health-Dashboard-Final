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
"[project]/src/config/biomarkerRanges.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "BIOMARKER_PANELS": ()=>BIOMARKER_PANELS,
    "BIOMARKER_RANGES": ()=>BIOMARKER_RANGES,
    "getBiomarkerStatus": ()=>getBiomarkerStatus
});
const BIOMARKER_RANGES = {
    // Lipid Panel
    totalCholesterol: {
        name: 'Total Cholesterol',
        unit: 'mg/dL',
        low: 200,
        normalMin: 200,
        normalMax: 239,
        high: 240,
        idealMin: 150,
        idealMax: 180,
        panel: 'Lipid Panel'
    },
    triglycerides: {
        name: 'Triglycerides',
        unit: 'mg/dL',
        low: 50,
        normalMin: 50,
        normalMax: 150,
        high: 150,
        idealMin: 50,
        idealMax: 100,
        panel: 'Lipid Panel'
    },
    cholHdlRatio: {
        name: 'Chol/HDL Ratio',
        unit: '',
        low: 3.5,
        normalMin: 3.5,
        normalMax: 5.0,
        high: 5.0,
        idealMax: 3.0,
        panel: 'Lipid Panel'
    },
    hdl: {
        name: 'HDL Cholesterol',
        unit: 'mg/dL',
        low: 40,
        normalMin: 40,
        normalMax: 59,
        high: 60,
        idealMin: 60,
        idealMax: 100,
        panel: 'Lipid Panel'
    },
    ldl: {
        name: 'LDL Cholesterol',
        unit: 'mg/dL',
        low: 100,
        normalMin: 100,
        normalMax: 159,
        high: 160,
        idealMin: 80,
        idealMax: 100,
        panel: 'Lipid Panel'
    },
    nonHdlCholesterol: {
        name: 'Non-HDL Cholesterol',
        unit: 'mg/dL',
        low: 130,
        normalMin: 130,
        normalMax: 159,
        high: 160,
        idealMax: 130,
        panel: 'Lipid Panel'
    },
    trigCholRatio: {
        name: 'Trig/Chol Ratio',
        unit: '',
        low: 2.0,
        normalMin: 2.0,
        normalMax: 4.0,
        high: 4.0,
        idealMax: 2.0,
        panel: 'Lipid Panel'
    },
    // CBC
    wbc: {
        name: 'WBC',
        unit: '/mm³',
        low: 5000,
        normalMin: 5000,
        normalMax: 10000,
        high: 10000,
        idealMin: 5000,
        idealMax: 8000,
        panel: 'CBC'
    },
    rbc: {
        name: 'RBC',
        unit: 'M/µL',
        low: 4.4,
        normalMin: 4.4,
        normalMax: 5.0,
        high: 5.0,
        idealMin: 4.4,
        idealMax: 5.0,
        panel: 'CBC'
    },
    hemoglobin: {
        name: 'Hemoglobin',
        unit: 'g/dL',
        low: 13.5,
        normalMin: 13.5,
        normalMax: 15,
        high: 15,
        idealMin: 13.5,
        idealMax: 15,
        panel: 'CBC'
    },
    hematocrit: {
        name: 'Hematocrit',
        unit: '%',
        low: 40,
        normalMin: 40,
        normalMax: 50,
        high: 50,
        idealMin: 40,
        idealMax: 50,
        panel: 'CBC'
    },
    mcv: {
        name: 'MCV',
        unit: 'fL',
        low: 85,
        normalMin: 85,
        normalMax: 92,
        high: 92,
        idealMin: 85,
        idealMax: 92,
        panel: 'CBC'
    },
    mch: {
        name: 'MCH',
        unit: 'pg',
        low: 27.7,
        normalMin: 27.7,
        normalMax: 32,
        high: 32,
        idealMin: 27.7,
        idealMax: 32,
        panel: 'CBC'
    },
    mchc: {
        name: 'MCHC',
        unit: 'g/dL',
        low: 32,
        normalMin: 32,
        normalMax: 36,
        high: 36,
        idealMin: 32,
        idealMax: 36,
        panel: 'CBC'
    },
    rdw: {
        name: 'RDW',
        unit: '%',
        low: 11.5,
        normalMin: 11.5,
        normalMax: 14.5,
        high: 14.5,
        idealMin: 11.5,
        idealMax: 13,
        panel: 'CBC'
    },
    plateletCount: {
        name: 'Platelet Count',
        unit: '/mm³',
        low: 150000,
        normalMin: 150000,
        normalMax: 400000,
        high: 400000,
        idealMin: 180000,
        idealMax: 350000,
        panel: 'CBC'
    },
    mpv: {
        name: 'MPV',
        unit: 'fL',
        low: 7.5,
        normalMin: 7.5,
        normalMax: 11.5,
        high: 11.5,
        idealMin: 8,
        idealMax: 10,
        panel: 'CBC'
    },
    // Thyroid Panel
    tsh: {
        name: 'TSH',
        unit: 'µIU/mL',
        low: 0.45,
        normalMin: 0.45,
        normalMax: 4.12,
        high: 4.12,
        idealMin: 0.5,
        idealMax: 2.5,
        panel: 'Thyroid Panel'
    },
    t3Uptake: {
        name: 'T3 Uptake',
        unit: '%',
        low: 24,
        normalMin: 24,
        normalMax: 39,
        high: 39,
        idealMin: 28,
        idealMax: 38,
        panel: 'Thyroid Panel'
    },
    t4Total: {
        name: 'T4 (Total)',
        unit: 'µg/dL',
        low: 4.5,
        normalMin: 4.5,
        normalMax: 12,
        high: 12,
        idealMin: 6,
        idealMax: 12,
        panel: 'Thyroid Panel'
    },
    freeT4Index: {
        name: 'Free T4 Index',
        unit: '',
        low: 1.2,
        normalMin: 1.2,
        normalMax: 4.9,
        high: 4.9,
        idealMin: 1.3,
        idealMax: 3.0,
        panel: 'Thyroid Panel'
    },
    // Other Labs
    vitaminD: {
        name: 'Vitamin D (25-OH)',
        unit: 'ng/mL',
        low: 20,
        normalMin: 20,
        normalMax: 50,
        high: 50,
        idealMin: 50,
        idealMax: 80,
        panel: 'Other Labs'
    },
    hemoglobinA1c: {
        name: 'Hemoglobin A1c',
        unit: '%',
        low: 5.7,
        normalMin: 5.7,
        normalMax: 6.4,
        high: 6.5,
        idealMin: 4.8,
        idealMax: 5.2,
        panel: 'Other Labs'
    },
    crp: {
        name: 'CRP',
        unit: 'mg/L',
        low: 1,
        normalMin: 1,
        normalMax: 3,
        high: 3,
        idealMax: 1,
        panel: 'Other Labs'
    },
    homocysteine: {
        name: 'Homocysteine',
        unit: 'µmol/L',
        low: 5,
        normalMin: 5,
        normalMax: 15,
        high: 15,
        idealMin: 5,
        idealMax: 8,
        panel: 'Other Labs'
    },
    insulin: {
        name: 'Insulin',
        unit: 'µIU/mL',
        low: 2,
        normalMin: 2,
        normalMax: 25,
        high: 25,
        idealMin: 2,
        idealMax: 7,
        panel: 'Other Labs'
    },
    glucose: {
        name: 'Glucose',
        unit: 'mg/dL',
        low: 70,
        normalMin: 70,
        normalMax: 100,
        high: 126,
        idealMin: 70,
        idealMax: 100,
        panel: 'Other Labs'
    }
};
const BIOMARKER_PANELS = {
    'Lipid Panel': [
        'totalCholesterol',
        'triglycerides',
        'cholHdlRatio',
        'hdl',
        'ldl',
        'nonHdlCholesterol',
        'trigCholRatio'
    ],
    'CBC': [
        'wbc',
        'rbc',
        'hemoglobin',
        'hematocrit',
        'mcv',
        'mch',
        'mchc',
        'rdw',
        'plateletCount',
        'mpv'
    ],
    'Thyroid Panel': [
        'tsh',
        't3Uptake',
        't4Total',
        'freeT4Index'
    ],
    'Other Labs': [
        'vitaminD',
        'hemoglobinA1c',
        'crp',
        'homocysteine',
        'insulin',
        'glucose'
    ]
};
function getBiomarkerStatus(biomarkerKey, value) {
    if (value === null || value === undefined) return 'unknown';
    const range = BIOMARKER_RANGES[biomarkerKey];
    if (!range) return 'unknown';
    // For HDL and Vitamin D, higher is better
    if ([
        'hdl',
        'vitaminD'
    ].includes(biomarkerKey)) {
        if (value < range.low) return 'low';
        if (value >= range.high) return 'high';
        return 'normal';
    }
    // For most biomarkers
    if (value < range.low) return 'low';
    if (value >= range.high) return 'high';
    return 'normal';
}
}),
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
"[project]/src/pages/api/employee/biomarkers.ts [api] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { a: __turbopack_async_module__ } = __turbopack_context__;
__turbopack_async_module__(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s({
    "default": ()=>handler
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data-source.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entity/UserBiometric.ts [api] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$biomarkerRanges$2e$ts__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/biomarkerRanges.ts [api] (ecmascript)");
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
;
const GET = async (req, res)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["ensureDataSource"])();
        const { userId = 56 } = req.query;
        const biometricRepository = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2d$source$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["AppDataSource"].getRepository(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entity$2f$UserBiometric$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["UserBiometric"]);
        // Get latest 3 biometric records for history
        const biometrics = await biometricRepository.find({
            where: {
                userId: Number(userId)
            },
            order: {
                createdWhen: 'DESC'
            },
            take: 3
        });
        if (biometrics.length === 0) {
            // Fallback to any user's data if requested user has none
            const fallbackBiometrics = await biometricRepository.find({
                order: {
                    createdWhen: 'DESC'
                },
                take: 3
            });
            biometrics.push(...fallbackBiometrics);
        }
        const latest = biometrics[0];
        if (!latest) {
            return res.status(404).json({
                error: 'No biometric data found'
            });
        }
        const createBiomarker = (biomarkerKey, value)=>{
            if (!value) return null;
            const range = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$biomarkerRanges$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["BIOMARKER_RANGES"][biomarkerKey];
            if (!range) return null;
            const history = biometrics.map((bio)=>({
                    date: new Date(bio.createdWhen).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                    }),
                    value: getBiomarkerValue(bio, biomarkerKey) || value,
                    labId: bio.id
                })).reverse();
            let status = 'normal';
            const optimalMin = range.idealMin || range.normalMin;
            const optimalMax = range.idealMax || range.normalMax;
            if (value < range.low) {
                status = 'critically low';
            } else if (value < optimalMin) {
                status = 'below optimal';
            } else if (value >= optimalMin && value <= optimalMax) {
                status = 'optimal';
            } else if (value > optimalMax && value < range.high) {
                status = 'above optimal';
            } else if (value >= range.high) {
                status = 'critically high';
            }
            // Special handling for HDL where higher is better
            if (biomarkerKey === 'hdl') {
                if (value < range.low) status = 'critically low';
                else if (value < optimalMin) status = 'below optimal';
                else status = 'optimal';
            }
            const trend = history.length > 1 ? history[history.length - 1].value > history[0].value ? 'up' : history[history.length - 1].value < history[0].value ? 'down' : 'stable' : 'stable';
            return {
                name: range.name,
                value: value.toString(),
                unit: range.unit,
                currentValue: value,
                status,
                lastTest: new Date(latest.createdWhen).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                }),
                trend,
                category: getCategoryForBiomarker(range.name),
                ranges: (()=>{
                    const optimalMin = range.idealMin || range.normalMin;
                    const optimalMax = range.idealMax || range.normalMax;
                    // Calculate smart zoom range based on current value and optimal zones
                    const minRelevant = Math.min(value * 0.7, optimalMin * 0.8);
                    const maxRelevant = Math.max(value * 1.3, optimalMax * 1.2, range.high);
                    return {
                        low: Math.max(0, minRelevant),
                        optimalMin,
                        optimalMax,
                        high: maxRelevant
                    };
                })(),
                normalRange: `${range.normalMin}-${range.normalMax} ${range.unit}`,
                history
            };
        };
        const getBiomarkerValue = (bio, biomarkerKey)=>{
            return bio[biomarkerKey];
        };
        const getCategoryForBiomarker = (name)=>{
            if ([
                'Total Cholesterol',
                'HDL Cholesterol',
                'LDL Cholesterol',
                'Triglycerides'
            ].includes(name)) {
                return 'Heart Health';
            }
            if ([
                'eGFR'
            ].includes(name)) {
                return 'Kidney Function';
            }
            return 'Metabolic';
        };
        // Get all available biomarkers from the latest record
        const allBiomarkerKeys = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$biomarkerRanges$2e$ts__$5b$api$5d$__$28$ecmascript$29$__["BIOMARKER_RANGES"]);
        const biomarkers = allBiomarkerKeys.map((key)=>createBiomarker(key, latest[key])).filter(Boolean);
        return res.status(200).json({
            biomarkers
        });
    } catch (error) {
        console.error('Error fetching biomarkers:', error);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__b9d1bf3f._.js.map