/**
 * Components / Footer.js
 * Toplam ve tamamlanan gorev sayisini gosterir.
 */
function Footer({ total, doneCount }) {
  return (
    <div className="text-center text-sm text-slate-500 mt-6">
      Toplam {total} görev · {doneCount} tamamlandı
    </div>
  );
}
