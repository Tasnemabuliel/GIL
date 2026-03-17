# GILIMESIKA - אתר דמו למערכת קורסים

אתר דמו ב-Next.js להצגת חוויית הלמידה במערכת הקורסים.

## התקנה והרצה

1. התקן את התלויות:
```bash
npm install
```

2. הרץ את השרת בפיתוח:
```bash
npm run dev
```

3. פתח את הדפדפן בכתובת:
```
http://localhost:3000
```

## מבנה הפרויקט

- `app/` - קבצי Next.js App Router
  - `layout.tsx` - Layout ראשי עם RTL
  - `page.tsx` - עמוד ראשי
  - `globals.css` - עיצוב גלובלי
- `components/` - קומפוננטות React
  - `Navbar.tsx` - תפריט עליון
  - `Hero.tsx` - אזור כניסה
  - `LessonsSection.tsx` - אזור השיעורים
  - `LessonModal.tsx` - חלון שיעור
  - `ProfileSection.tsx` - אזור פרופיל והתקדמות

## תכונות

- ✅ עברית מלאה + RTL
- ✅ עיצוב פשוט וידידותי
- ✅ רספונסיבי למובייל ודסקטופ
- ✅ 6 שיעורים עם מערכת נעילה/פתיחה
- ✅ שאלות משוב לאחר כל שיעור
- ✅ מעקב התקדמות
- ✅ רמות התקדמות (התחלה, מתקדם/ת, מצטיין/ת)

## טכנולוגיות

- Next.js 14 (App Router)
- TypeScript
- CSS Modules
- React 18
