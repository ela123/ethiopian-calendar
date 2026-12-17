import test from "node:test";
import assert from "node:assert/strict";
import { calculateBahireHasab } from "./bahireHasab.js";

test("2013 E.C. matches documented Amharic Bahire Hasab example", () => {
  const res = calculateBahireHasab(2013);
  assert.equal(res.wengelawi, "ማቴዎስ ዘመን");
  assert.equal(res.newYearDay, "ዓርብ");
  assert.equal(res.abektie, 17);
  assert.equal(res.metqi, 13);
  assert.equal(res.nenewe, "የካቲት 15");
  assert.equal(res.abiyTsom, "የካቲት 29");
  assert.equal(res.debreZeyt, "መጋቢት 26");
  assert.equal(res.hosaena, "ሚያዚያ 17");
  assert.equal(res.siklet, "ሚያዚያ 22");
  assert.equal(res.tensae, "ሚያዚያ 24");
  assert.equal(res.rekbeKahnat, "ግንቦት 18");
  assert.equal(res.erget, "ሰኔ 3");
  assert.equal(res.peraklitos, "ሰኔ 13");
  assert.equal(res.tsomeHawaryat, "ሰኔ 14");
  assert.equal(res.tsomeDihenet, "ሰኔ 16");
});

test("2015 E.C. matches documented English Bahire Hasab example", () => {
  const res = calculateBahireHasab(2015);
  assert.equal(res.wengelawi, "ሉቃስ ዘመን");
  assert.equal(res.newYearDay, "እሁድ");
  assert.equal(res.abektie, 9);
  assert.equal(res.metqi, 21);
  assert.equal(res.nenewe, "ጥር 29");
  assert.equal(res.abiyTsom, "የካቲት 13");
  assert.equal(res.debreZeyt, "መጋቢት 10");
  assert.equal(res.hosaena, "ሚያዚያ 1");
  assert.equal(res.siklet, "ሚያዚያ 6");
  assert.equal(res.tensae, "ሚያዚያ 8");
  assert.equal(res.rekbeKahnat, "ግንቦት 2");
  assert.equal(res.erget, "ግንቦት 17");
  assert.equal(res.peraklitos, "ግንቦት 27");
  assert.equal(res.tsomeHawaryat, "ግንቦት 28");
  assert.equal(res.tsomeDihenet, "ግንቦት 30");
});

test("2024 E.C. (medeb = 0) sets wenber to 18 instead of -1", () => {
  const res = calculateBahireHasab(2024);
  assert.equal(res.wenber, 18);
  assert.equal(res.abektie, 18);
  assert.equal(res.metqi, 12);
  assert.ok(!res.nenewe.includes("-"));
});

test("2025 E.C. (wenber = 0) handles abektie 0 and metqi 30", () => {
  const res = calculateBahireHasab(2025);
  assert.equal(res.wenber, 0);
  assert.equal(res.abektie, 0);
  assert.equal(res.metqi, 30);
  assert.equal(res.nenewe, "የካቲት 7");
});

test("2042 E.C. (hamer = 30) keeps day 30 in Tirr instead of day 0", () => {
  const res = calculateBahireHasab(2042);
  assert.equal(res.nenewe, "ጥር 30");
  assert.equal(res.abiyTsom, "የካቲት 14");
});

test("rejects invalid or non-positive years", () => {
  assert.throws(() => calculateBahireHasab(0));
  assert.throws(() => calculateBahireHasab(-2015));
  assert.throws(() => calculateBahireHasab("abc"));
});
