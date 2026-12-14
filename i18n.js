/*
 * EvenSplit translations: English, French, Arabic.
 * Placeholders like {name} are filled in by translate().
 * A key can be an object { one, other } for simple plurals.
 */
(function (root) {
  'use strict';

  var LANGS = [
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'fr', label: 'Français', dir: 'ltr' },
    { code: 'ar', label: 'العربية', dir: 'rtl' }
  ];

  var STRINGS = {
    en: {
      language: 'Language',
      groupNamePlaceholder: 'Group name, e.g. Trip to Tikjda',
      currency: 'Currency',
      people: 'People',
      addName: 'Add a name',
      add: 'Add',
      addExpenseTitle: 'Add an expense',
      descPlaceholder: 'What was it? e.g. Groceries',
      amount: 'Amount',
      paidBy: 'Paid by',
      splitBetween: 'Split between',
      splitHint: '(tick who shares it; raise a weight if someone takes a bigger part)',
      addExpense: 'Add expense',
      balances: 'Balances',
      settleUp: 'Settle up',
      copySummary: 'Copy summary',
      expenses: 'Expenses',
      copyShareLink: 'Copy share link',
      exportFile: 'Export file',
      importFile: 'Import file',
      startOver: 'Start over',
      footer: 'Everything stays in this browser. Nothing is sent anywhere.',
      emptyPeople: 'Add the people who share costs.',
      addPeopleFirst: 'Add people first.',
      isOwed: 'is owed',
      owes: 'owes',
      isSquare: 'is square',
      noOneYet: 'No one yet.',
      pays: '{from} pays {to}',
      everyoneSquare: 'Everyone is square.',
      addExpenseToSee: 'Add an expense to see who pays whom.',
      expenseLine: '{payer} paid · split with {who}',
      everyone: 'everyone',
      expenseDefault: 'Expense',
      noExpenses: 'No expenses yet.',
      dupPerson: '{name} is already in the group.',
      personInvolved: '{name} is part of an expense. Delete those expenses first.',
      errAmount: 'Enter an amount like 1500 or 12.50.',
      errSplit: 'Tick at least one person to split with.',
      toastAdded: 'Expense added',
      toastSummary: 'Summary copied',
      toastLink: 'Share link copied',
      toastImported: 'Group imported',
      confirmDelete: 'Delete "{desc}" ({amount})?',
      summary: { one: '{name}: {total} spent in {n} expense.', other: '{name}: {total} spent in {n} expenses.' },
      ourGroup: 'Our group',
      summaryPays: '• {from} pays {to} {amount}',
      confirmImport: 'Replace the current group with "{name}"?',
      importedGroup: 'imported group',
      badFile: 'That file is not an EvenSplit group.',
      confirmReset: 'Clear all people and expenses?',
      confirmShared: 'Open the shared group "{name}"? It replaces what you have here.',
      group: 'group',
      badLink: 'That share link is broken or incomplete.',
      copyPrompt: 'Copy this:',
      removePerson: 'Remove {name}',
      weightFor: 'Weight for {name}',
      deleteExpense: 'Delete expense'
    },
    fr: {
      language: 'Langue',
      groupNamePlaceholder: 'Nom du groupe, ex. Voyage à Tikjda',
      currency: 'Devise',
      people: 'Personnes',
      addName: 'Ajouter un nom',
      add: 'Ajouter',
      addExpenseTitle: 'Ajouter une dépense',
      descPlaceholder: 'Quoi ? ex. Courses',
      amount: 'Montant',
      paidBy: 'Payé par',
      splitBetween: 'Partagé entre',
      splitHint: '(cochez qui participe ; augmentez le poids si quelqu’un prend une plus grande part)',
      addExpense: 'Ajouter la dépense',
      balances: 'Soldes',
      settleUp: 'Remboursements',
      copySummary: 'Copier le résumé',
      expenses: 'Dépenses',
      copyShareLink: 'Copier le lien de partage',
      exportFile: 'Exporter',
      importFile: 'Importer',
      startOver: 'Tout effacer',
      footer: 'Tout reste dans ce navigateur. Rien n’est envoyé nulle part.',
      emptyPeople: 'Ajoutez les personnes qui partagent les frais.',
      addPeopleFirst: 'Ajoutez d’abord des personnes.',
      isOwed: 'doit recevoir',
      owes: 'doit',
      isSquare: 'est à jour',
      noOneYet: 'Personne pour l’instant.',
      pays: '{from} rembourse {to}',
      everyoneSquare: 'Tout le monde est à jour.',
      addExpenseToSee: 'Ajoutez une dépense pour voir qui rembourse qui.',
      expenseLine: 'payé par {payer} · partagé avec {who}',
      everyone: 'tout le monde',
      expenseDefault: 'Dépense',
      noExpenses: 'Aucune dépense pour l’instant.',
      dupPerson: '{name} est déjà dans le groupe.',
      personInvolved: '{name} fait partie d’une dépense. Supprimez d’abord ces dépenses.',
      errAmount: 'Saisissez un montant comme 1500 ou 12,50.',
      errSplit: 'Cochez au moins une personne pour le partage.',
      toastAdded: 'Dépense ajoutée',
      toastSummary: 'Résumé copié',
      toastLink: 'Lien de partage copié',
      toastImported: 'Groupe importé',
      confirmDelete: 'Supprimer « {desc} » ({amount}) ?',
      summary: { one: '{name} : {total} dépensés en {n} dépense.', other: '{name} : {total} dépensés en {n} dépenses.' },
      ourGroup: 'Notre groupe',
      summaryPays: '• {from} rembourse {to} {amount}',
      confirmImport: 'Remplacer le groupe actuel par « {name} » ?',
      importedGroup: 'groupe importé',
      badFile: 'Ce fichier n’est pas un groupe EvenSplit.',
      confirmReset: 'Effacer toutes les personnes et dépenses ?',
      confirmShared: 'Ouvrir le groupe partagé « {name} » ? Il remplace ce que vous avez ici.',
      group: 'groupe',
      badLink: 'Ce lien de partage est cassé ou incomplet.',
      copyPrompt: 'Copiez ceci :',
      removePerson: 'Retirer {name}',
      weightFor: 'Poids pour {name}',
      deleteExpense: 'Supprimer la dépense'
    },
    ar: {
      language: 'اللغة',
      groupNamePlaceholder: 'اسم المجموعة، مثلًا: رحلة إلى تيكجدة',
      currency: 'العملة',
      people: 'الأشخاص',
      addName: 'أضف اسمًا',
      add: 'إضافة',
      addExpenseTitle: 'إضافة مصروف',
      descPlaceholder: 'ما هو؟ مثلًا: مشتريات البقالة',
      amount: 'المبلغ',
      paidBy: 'الدافع',
      splitBetween: 'يُقسَّم بين',
      splitHint: '(حدّد من يشارك فيه، وارفع الوزن إذا أخذ أحدهم حصة أكبر)',
      addExpense: 'إضافة المصروف',
      balances: 'الأرصدة',
      settleUp: 'التسوية',
      copySummary: 'نسخ الملخص',
      expenses: 'المصاريف',
      copyShareLink: 'نسخ رابط المشاركة',
      exportFile: 'تصدير ملف',
      importFile: 'استيراد ملف',
      startOver: 'البدء من جديد',
      footer: 'كل شيء يبقى في هذا المتصفح. لا يُرسَل أي شيء إلى أي مكان.',
      emptyPeople: 'أضف الأشخاص الذين يتقاسمون التكاليف.',
      addPeopleFirst: 'أضف أشخاصًا أولًا.',
      isOwed: 'دائن',
      owes: 'مدين',
      isSquare: 'حسابه متوازن',
      noOneYet: 'لا أحد بعد.',
      pays: 'من {from} إلى {to}',
      everyoneSquare: 'حسابات الجميع متوازنة.',
      addExpenseToSee: 'أضف مصروفًا لترى من يدفع لمن.',
      expenseLine: 'الدافع: {payer} · مقسَّم بين {who}',
      everyone: 'الجميع',
      expenseDefault: 'مصروف',
      noExpenses: 'لا توجد مصاريف بعد.',
      dupPerson: 'الاسم {name} موجود في المجموعة بالفعل.',
      personInvolved: 'الاسم {name} مرتبط بمصروف. احذف تلك المصاريف أولًا.',
      errAmount: 'أدخل مبلغًا مثل 1500 أو 12.50.',
      errSplit: 'حدّد شخصًا واحدًا على الأقل للتقسيم.',
      toastAdded: 'تمت إضافة المصروف',
      toastSummary: 'تم نسخ الملخص',
      toastLink: 'تم نسخ رابط المشاركة',
      toastImported: 'تم استيراد المجموعة',
      confirmDelete: 'حذف «{desc}» ({amount})؟',
      summary: '{name}: المجموع {total} (عدد المصاريف: {n}).',
      ourGroup: 'مجموعتنا',
      summaryPays: '• من {from} إلى {to}: {amount}',
      confirmImport: 'استبدال المجموعة الحالية بـ «{name}»؟',
      importedGroup: 'المجموعة المستوردة',
      badFile: 'هذا الملف ليس مجموعة EvenSplit.',
      confirmReset: 'مسح كل الأشخاص والمصاريف؟',
      confirmShared: 'فتح المجموعة المشتركة «{name}»؟ ستحل محل ما لديك هنا.',
      group: 'المجموعة',
      badLink: 'رابط المشاركة هذا معطوب أو ناقص.',
      copyPrompt: 'انسخ هذا:',
      removePerson: 'حذف {name}',
      weightFor: 'الوزن لـ {name}',
      deleteExpense: 'حذف المصروف'
    }
  };

  function langInfo(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }

  /** Pick a starting language from the browser's preferred languages. */
  function detect(preferred) {
    var list = preferred || [];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (STRINGS[code]) return code;
    }
    return 'en';
  }

  function translate(lang, key, params) {
    var table = STRINGS[lang] || STRINGS.en;
    var s = key in table ? table[key] : STRINGS.en[key];
    if (s === undefined) return key;
    if (typeof s === 'object') s = params && params.n === 1 ? s.one : s.other;
    return s.replace(/\{(\w+)\}/g, function (m, k) {
      return params && k in params ? String(params[k]) : m;
    });
  }

  var api = { LANGS: LANGS, STRINGS: STRINGS, translate: translate, detect: detect, langInfo: langInfo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EvenSplitI18n = api;
})(this);
