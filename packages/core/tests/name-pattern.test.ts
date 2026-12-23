/**
 * NAME on everyday text. Most false alarms are taken from tests/fixtures/everyday-messages.ts.
 */

import { describe, expect, it } from "vitest";
import { OpenRedaction } from "../src/detector";

const detector = new OpenRedaction();

const names = async (text: string) =>
  (await detector.detect(text)).detections
    .filter((d) => d.type === "NAME")
    .map((d) => d.value);

describe("NAME false alarms on everyday text", () => {
  it.each([
    "I use 1Password or Bitwarden. What is a good passcode length?",
    "Steam tag: Roguelike. What are the best games with it?",
    "It's 4 digits on the front for Amex. Do debit cards have one too?",
    "The eye icon doesn't show in Safari. How do I add one?",
    "Das Haus kostet 485.000 € plus 2 % Notar. Was zahle ich insgesamt?",
    "Tore in der 12., 45. und 78. Minute. Schreib einen kurzen Spielbericht.",
    "Lyon 3-1 Nantes, Brest 4-0 Metz. Qui est premier maintenant ?",
    "Cuisson 25 min à 200 °C. Je peux remplacer le lait par du lait d'avoine ?",
  ])("does not run across a sentence end: %s", async (text) => {
    expect(await names(text)).toEqual([]);
  });

  it.each([
    "Bestellung Nr. 393-7509292 kam beschädigt an.",
    "Licence No. MORGA 75 31 16 SM 9 IJ",
    "Purchase Order No. 12345 has shipped.",
    "Kunde Rechnung Nr. 12 ist offen.",
  ])("skips a number label: %s", async (text) => {
    expect(await names(text)).toEqual([]);
  });

  it("skips initials on their own", async () => {
    expect(await names("U.S. E.U. trade talks resume.")).toEqual([]);
  });

  it.each([
    "In Go, why does `for i := range 10` work in 1.22 but not 1.21?",
    "Im Jahr 2028 sollen mehr Fahrgäste mit der Bahn fahren.",
    "Meine Bestellnummer 715-3425577 ist noch nicht angekommen.",
    "Mein Gehalt: 4.150,00 € brutto, Steuerklasse 1.",
    "Welche Spiele laufen im Free-TV?",
    "¿Son de la tienda y de la caja?",
    "In London-based firms, pay rose.",
    "In Spanish-speaking countries it differs.",
    "Im Online-Shop kaufen.",
  ])("does not start at an opening word: %s", async (text) => {
    expect(await names(text)).toEqual([]);
  });

  it.each([
    "SELECT customer_id FROM orders GROUP BY customer_id HAVING SUM(amount) > 1000",
    "SELECT * FROM orders WHERE total > 100 ORDER BY id DESC LIMIT 50",
    "SELECT * FROM orders LEFT JOIN users ON orders.user_id = users.id",
  ])("skips SQL keywords: %s", async (text) => {
    expect(await names(text)).toEqual([]);
  });
});

describe("NAME finds real names", () => {
  it.each([
    ["Maria Lopez called about the bill.", "Maria Lopez"],
    ["Signed, Dr. Priya Raman", "Priya Raman"],
    ["Dr Priya Raman will call back.", "Priya Raman"],
    ["Sgt. Smith was on duty.", "Smith"],
    ["Sra. Martinez llamó ayer.", "Martinez"],
    ["Cc: Mx. Kim", "Kim"],
    ["Maj. Smith reported.", "Smith"],
    ["Cpl. Jones reported.", "Jones"],
    ["Insp. Morse arrived.", "Morse"],
    ["Supt. Hastings called.", "Hastings"],
    ["Det. Lund is here.", "Lund"],
    ["Pr. Dupuis enseigne.", "Dupuis"],
    ["Profa. Lima deu aula.", "Lima"],
    ["Lt. Gen. Smith arrived.", "Lt. Gen. Smith"],
    ["Lt. Col. Smith arrived.", "Lt. Col. Smith"],
    ["Brig. Gen. Smith arrived.", "Brig. Gen. Smith"],
    ["J. Smith signed the lease.", "J. Smith"],
    ["I met J.K. Rowling once.", "J.K. Rowling"],
    ["Contact Jan van der Berg for access", "Jan van der Berg"],
    ["Jean de la Fontaine wrote fables.", "Jean de la Fontaine"],
    ["Son Heung-min scored twice.", "Son Heung-min"],
    ["Meine Kollegin Anna Schmidt hat angerufen.", "Anna Schmidt"],
    ["In Paris I met Maria Lopez.", "Maria Lopez"],
    ["Passenger: MARIA LOPEZ", "MARIA LOPEZ"],
  ])("%s", async (text, name) => {
    expect((await names(text)).some((value) => value.includes(name))).toBe(
      true,
    );
  });

  it.each([
    ["Maria Lopez No. 12345", "Maria Lopez"],
    ["Maria Lopez Nr. 12345", "Maria Lopez"],
    ["Maria Lopez No 12345", "Maria Lopez"],
    ["Maria Lopez Passport No. 12345", "Maria Lopez"],
    ["Kunde Anna Schmidt Nr. 4471", "Kunde Anna Schmidt"],
  ])("ends the name before a number label: %s", async (text, name) => {
    expect(await names(text)).toEqual([name]);
  });

  it.each([
    ["Robert St. John called.", "Robert St. John"],
    ["Dr. Robert St. John called.", "Robert St. John"],
    ["Mr. St. John called.", "St. John"],
    ["Louis St. Laurent was prime minister.", "Louis St. Laurent"],
    ["Buffy Ste. Marie sang.", "Buffy Ste. Marie"],
  ])("keeps a saint surname whole: %s", async (text, name) => {
    expect(await names(text)).toEqual([name]);
  });

  it.each([
    "I live on Baker St. What now?",
    "St. Petersburg is cold in winter.",
  ])("does not read every St. as a surname: %s", async (text) => {
    expect(await names(text)).toEqual([]);
  });

  it.each([
    ["Im Yoon-ah sang.", "Im Yoon-ah"],
    ["Im Dong-hyun won gold.", "Im Dong-hyun"],
    ["Im Kwon-taek directed it.", "Im Kwon-taek"],
    ["In Jung-ho called.", "In Jung-ho"],
    ["In Seoul I met Im Soo-jung yesterday.", "Im Soo-jung"],
  ])("finds Korean surnames Im and In: %s", async (text, name) => {
    expect(await names(text)).toEqual([name]);
  });

  it.each([
    ["Wm. Shakespeare wrote plays.", "Wm. Shakespeare"],
    ["Geo. Washington signed.", "Geo. Washington"],
    ["Hon. Smith presided.", "Hon. Smith"],
    ["Adm. Nimitz commanded.", "Adm. Nimitz"],
    ["Atty. Santos called.", "Atty. Santos"],
  ])("keeps an abbreviated given name or title: %s", async (text, name) => {
    expect(await names(text)).toEqual([name]);
  });

  it("stops the name at the end of a sentence", async () => {
    expect(await names("I spoke to Maria Lopez. She said hi.")).toEqual([
      "Maria Lopez",
    ]);
  });
});
