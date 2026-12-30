const chieuCao = 184;
const soLeChieuCao = chieuCao % 100;

const canNangLyTuong = soLeChieuCao * 9 / 10;
const canNangToiDa = soLeChieuCao;
const canNangToiThieu = soLeChieuCao * 8 / 10;

console.log("Cân nang lý tưởng: " + canNangLyTuong);
console.log("Cân nang tối đa: " + canNangToiDa);
console.log("Cân nang tối thiểu: " + canNangToiThieu);