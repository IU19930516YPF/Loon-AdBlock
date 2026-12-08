// 12306.js —— vendored 到 IU19930516YPF/Loon-AdBlock
// 来源：kokoryh/Script js/12306.js（master 分支 2026-12-08 拉取）
// 并入本仓库：2026-12-08；与拉取时原版一致，未做修改。MD5: 6cdefd08bffa054a55272f0bcd4e837f
!function(){let e,a=JSON.parse($request.body);e="0007"===a.placementNo?'{"materialsList":[{"billMaterialsId":"255","filePath":"h","creativeType":1}],"advertParam":{"skipTime":1}}':"G0054"===a.placementNo?'{"code":"00","materialsList":[{}]}':'{"code":"00","message":"无广告返回"}';"undefined"!=typeof $task?$done({body:e}):$done({response:{body:e}})}();