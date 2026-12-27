/**
 * 🐍 파이썬 퀴즈 결과 수합용 Google Apps Script
 *
 * 사용법: 구글 시트 → 확장 프로그램 → Apps Script 에 이 코드를 통째로 붙여 넣고
 *         "배포 → 새 배포 → 웹 앱"으로 배포하세요. (배포_가이드.md 참고)
 */
const SHEET_NAME = "결과";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // 여러 학생이 동시에 제출해도 줄이 섞이지 않게
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    if (sh.getLastRow() === 0) {
      sh.appendRow(["제출 시각", "이름", "단원", "점수", "맞힌 문제", "전체 문제",
                    "정답률(%)", "최고 콤보", "틀린 문제 번호(단원-번호)"]);
      sh.getRange(1, 1, 1, 9).setFontWeight("bold").setBackground("#ffe8a3");
      sh.setFrozenRows(1);
    }

    sh.appendRow([
      new Date(),
      String(d.name || "").slice(0, 30),
      d.unitTitle,
      Number(d.score) || 0,
      Number(d.correct) || 0,
      Number(d.total) || 0,
      d.total ? Math.round((d.correct / d.total) * 100) : 0,
      Number(d.bestStreak) || 0,
      (d.wrongList || []).join(", ")
    ]);

    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error: " + err);
  } finally {
    lock.releaseLock();
  }
}

// 브라우저로 주소를 열었을 때 작동 확인용
function doGet() {
  return ContentService.createTextOutput("파이썬 퀴즈 결과 수합 서버가 작동 중이에요 ✅");
}
