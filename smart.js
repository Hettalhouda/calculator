// جلب العناصر من DOM
        const themeToggle = document.getElementById('dark');
        const themeIcon = document.getElementById('theme-icon');
        const body = document.getElementById('body'); // تأكد من جلب الـ body بالـ ID
        const historyValue = document.getElementById('history_value');
        const outputValue = document.getElementById('output_value');
        
        // جلب جميع الأزرار ذات الكلاس 'btn' (الأرقام والعمليات الأساسية)
        const numberAndOperationButtons = document.querySelectorAll('.btn');
        const copyButton = document.getElementById('btnn1'); // زر Copy

        let currentExpression = ''; // لتخزين التعبير الرياضي الحالي

        // إضافة مستمع حدث لزر تبديل الوضع الليلي
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark'); // تبديل الكلاس 'dark' على عنصر <body>
            if (body.classList.contains('dark')) {
                themeIcon.classList.remove('fa-sun'); // تغيير الأيقونة إلى القمر في الوضع الليلي
                themeIcon.classList.add('fa-moon');
            } else {
                themeIcon.classList.remove('fa-moon'); // تغيير الأيقونة إلى الشمس في الوضع النهاري
                themeIcon.classList.add('fa-sun');
            }
        });

        // إضافة مستمعي أحداث للأزرار ذات الكلاس 'btn'
        numberAndOperationButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const buttonText = e.target.innerText;
                currentExpression += buttonText;
                outputValue.value = currentExpression;
            });
        });

        // دالة العاملية (Factorial) - تطبيق بسيط
        function factorial(n) {
            if (n < 0) return NaN;
            if (n === 0) return 1;
            let result = 1;
            for (let i = 2; i <= n; i++) {
                result *= i;
            }
            return result;
        }

        // الدوال العلمية التي تم ربطها بـ onclick في HTML
        function sin() {
            try {
                const angle = parseFloat(outputValue.value);
                if (isNaN(angle)) throw new Error("Invalid input for sin");
                outputValue.value = Math.sin(angle * Math.PI / 180); // تحويل الدرجات إلى راديان
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Sin Error:", e);
            }
        }

        function cos() {
            try {
                const angle = parseFloat(outputValue.value);
                if (isNaN(angle)) throw new Error("Invalid input for cos");
                outputValue.value = Math.cos(angle * Math.PI / 180); // تحويل الدرجات إلى راديان
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Cos Error:", e);
            }
        }

        function tan() {
            try {
                const angle = parseFloat(outputValue.value);
                if (isNaN(angle)) throw new Error("Invalid input for tan");
                outputValue.value = Math.tan(angle * Math.PI / 180); // تحويل الدرجات إلى راديان
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Tan Error:", e);
            }
        }

        function pow() { // x²
            try {
                const num = parseFloat(outputValue.value);
                if (isNaN(num)) throw new Error("Invalid input for x²");
                outputValue.value = Math.pow(num, 2);
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Power Error:", e);
            }
        }

        function triblr() { // x³ (تم تصحيح الدالة لتكون مكعب بدلاً من جذر)
            try {
                const num = parseFloat(outputValue.value);
                if (isNaN(num)) throw new Error("Invalid input for x³");
                outputValue.value = Math.pow(num, 3);
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Cube Error:", e);
            }
        }

        function sqrt() { // √ (تم تصحيح الدالة لتكون الجذر التربيعي)
            try {
                const num = parseFloat(outputValue.value);
                if (isNaN(num) || num < 0) throw new Error("Invalid input for √");
                outputValue.value = Math.sqrt(num);
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Sqrt Error:", e);
            }
        }

        function log() { // Log (تم تصحيح الدالة لتكون لوغاريتم للأساس 10)
            try {
                const num = parseFloat(outputValue.value);
                if (isNaN(num) || num <= 0) throw new Error("Invalid input for Log");
                outputValue.value = Math.log10(num);
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Log Error:", e);
            }
        }

        function pi() {
            outputValue.value = Math.PI; // استخدام Math.PI لقيمة أدق
            currentExpression = outputValue.value;
        }

        function fact() { // x!
            try {
                const num = parseInt(outputValue.value);
                if (isNaN(num) || num < 0 || num % 1 !== 0) throw new Error("Invalid input for factorial");
                outputValue.value = factorial(num);
                currentExpression = outputValue.value;
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Factorial Error:", e);
            }
        }

        function ac() { // مسح حرف واحد (Backspace)
            currentExpression = outputValue.value.slice(0, -1);
            outputValue.value = currentExpression;
            historyValue.value = ''; // مسح سجل العمليات عند استخدام Backspace
        }

        function c() { // مسح الكل (Clear)
            currentExpression = '';
            historyValue.value = '';
            outputValue.value = '';
        }
        
        // دالة لتقييم التعبير عند الضغط على زر المساواة
        function calculateResult() {
            try {
                historyValue.value = currentExpression + '=';
                // تحذير: استخدام eval() يمكن أن يكون خطيرًا إذا كان الإدخال غير موثوق به.
                // لتطبيق حقيقي، يفضل استخدام مكتبة آمنة لتحليل التعبيرات الرياضية.
                const result = eval(currentExpression);
                outputValue.value = result;
                currentExpression = result.toString(); // تعيين الناتج كتعبير حالي للعمليات المتسلسلة
            } catch (e) {
                outputValue.value = 'Error';
                currentExpression = '';
                console.error("Calculation Error:", e);
            }
        }

        // إضافة مستمع حدث لزر Copy
        copyButton.addEventListener('click', () => {
            outputValue.select(); // تحديد النص في حقل الناتج
            document.execCommand('copy'); // نسخ النص إلى الحافظة
            // توفير ملاحظات بصرية للمستخدم
            const originalText = copyButton.textContent;
            copyButton.textContent = 'Copied!';
            setTimeout(() => {
                copyButton.textContent = originalText;
            }, 1500);
        });

        // إعداد الأيقونة الأولية للوضع الليلي/النهاري عند تحميل الصفحة
        if (body.classList.contains('dark')) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }