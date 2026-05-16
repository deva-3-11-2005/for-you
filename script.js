document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('custom-cursor');
    const heroSection = document.getElementById('hero');
    const hubSection = document.getElementById('hub');
    const detailSection = document.getElementById('detail-view');
    const bgOverlay = document.getElementById('bg-overlay');
    const bgImage = document.getElementById('bg-image');

    const startBtn = document.getElementById('start-btn');
    const backBtn = document.querySelector('.back-btn');
    const optionCards = document.querySelectorAll('.option-card');

    const detailTitle = document.getElementById('detail-title');
    const detailText = document.getElementById('detail-text');

    // --- Content Data ---
    const messages = {
        kovam: {
            title: "Nee Kovama Irukkum Bothu",
            text: "Ulagam unna tension aakunalu, un manasu valikkum bothu, naan unakku aravanaippa iruppen.\n\nEnkitta un kovatha kaattu, kathi azhu, aana adhu mudinja piragum, naan un kaigala pidichikittu ingaye dhan iruppen.\n\nEnna kovam ma irunthalum katu enkita sollu share pannu na iruken enaku enna pannanum sollu unna epadi pathukanum sollu kathukuren enkita kathi kuda pesu silent ha irukatha na pakathula silent ha irupan pathukuren",
            color: "#ff4757",
            gradient: "radial-gradient(circle at center, rgba(255, 71, 87, 0.15) 0%, var(--bg-color) 100%)",
            bgUrl: "url('https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=2000&auto=format&fit=crop')"
        },
        tension: {
            title: "Nee Tension Ah Irukkum Bothu",
            text: "Un mind romba yosikkum bothu, ellame baarama theriyum bothu... just moochu vidu.\n\nEn mela saaichikko. Un kavalaiyellam en kitta kudu. Nee thaniya illa, namma serndhu idhayellam sari pannuvom.\n\nVeetula sanda tension ha sollu ipadi aiduchi da kadupa iruku tension ha iruku nu naa kekuren pesalam elam meyy na ethuku iruken share pannu da 🫂 💖",
            color: "#ffa502",
            gradient: "radial-gradient(circle at center, rgba(255, 165, 2, 0.15) 0%, var(--bg-color) 100%)",
            bgUrl: "url('https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=2000&auto=format&fit=crop')"
        },
        bayam: {
            title: "Unakku Bayama Irukkum Bothu",
            text: "Iruttu unna bayamuruthum bothu, edhuvum puriyadha nerathula, naan unakku munnadi oru kavasama nippan.\n\nUn kaiya gattiyama pidichippen. Edha paathu bayandhalum namma serndhu face pannuvom. Enkitta nee safe ah irukka.\n\nNee ethavathu solli ena hurt panniduva yosikuriya bayapudatha solu aluthalum nee tha na ena pathuka pora ne ethavathu pannalame na un side dhan irupan trust me.💖",
            color: "#747d8c",
            gradient: "radial-gradient(circle at center, rgba(47, 53, 66, 0.5) 0%, var(--bg-color) 100%)",
            bgUrl: "url('https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2000&auto=format&fit=crop')"
        },
        pain: {
            title: "Nee Valila Irukkum Bothu",
            text: "Un idhayam valikira nerathula, kannir varum bothu, naan unakku thol koduppen.\n\nEnnala valiya udane pokka mudiyadhunu theriyum, aana nee adha thaniya sumakka thevaila nu sathiyam panren. Velicham varum varai naan un koodave iruttula utkarndhu iruppen.\n\nNee thaniya illa ethuva irunthalum un thunaiku tha na iruken thol sanji kadha pesa mautm illa valiyum tha sollu na irupen 🥺 💖",
            color: "#a4b0be",
            gradient: "radial-gradient(circle at center, rgba(87, 96, 111, 0.3) 0%, var(--bg-color) 100%)",
            bgUrl: "url('https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=2000&auto=format&fit=crop')"
        },
        nothing: {
            title: "Nee Empty Ah Feel Pannum Bothu",
            text: "Unakku edhume thonadha, empty ah, illa suthama edhume fill agadha naatkalil kooda... nee enaku ellame.\n\nNee act panna thevaila, sirikka thevaila. Just iru. Nee empty ah feel pannalum, en anbu eppavum unakku muzhusa irukkum.\n\n Nee bore adikutha enna seiya theriyala naalum enkita vaa na iruken.",
            color: "#1e90ff",
            gradient: "radial-gradient(circle at center, rgba(30, 144, 255, 0.15) 0%, var(--bg-color) 100%)",
            bgUrl: "url('https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2000&auto=format&fit=crop')"
        },
        love: {
            title: "Nee Anba Feel Pannum Bothu",
            text: "Un manasu mulukka santhosamum anbum irukkum bothu, adhaye thiruppi kaatura kannadiya naan irukkanum nu nenaikiren.\n\nUnnoda sandhoshamana tharunangalla, naan dhan satham pottu unna kondaduven. I love you, eppavum.\n\n Thegata thegata thaa love pannuven seriyaa kadhalum seri kamamum seri epavum mulusa unaku thaa seriyaa intha thangathuku thaa 💖",
            color: "#ff6b81",
            gradient: "radial-gradient(circle at center, rgba(255, 107, 129, 0.15) 0%, var(--bg-color) 100%)",
            bgUrl: "url('https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=2000&auto=format&fit=crop')"
        }
    };

    // --- Custom Cursor Logic ---
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const addCursorHover = (elements) => {
        elements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.background = 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 70%)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)';
            });
        });
    };

    addCursorHover([startBtn, backBtn, ...optionCards]);

    // --- Navigation Logic ---
    function switchSection(from, to) {
        from.classList.remove('active');
        setTimeout(() => {
            to.classList.add('active');
        }, 800); // Wait for fade out
    }

    startBtn.addEventListener('click', () => {
        switchSection(heroSection, hubSection);
    });

    backBtn.addEventListener('click', () => {
        switchSection(detailSection, hubSection);
        // Reset background
        bgOverlay.style.background = 'rgba(0, 0, 0, 0.35)';
        bgImage.style.backgroundImage = "url('https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=2000&auto=format&fit=crop')";
    });

    // --- 3D Tilt Logic ---
    optionCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // --- Card Click Logic ---
    optionCards.forEach(card => {
        card.addEventListener('click', () => {
            const situation = card.getAttribute('data-situation');
            const data = messages[situation];

            if (data) {
                // Update content
                detailTitle.textContent = data.title;
                detailTitle.style.color = data.color;

                // Animate text reveal
                detailText.style.opacity = '0';
                setTimeout(() => {
                    detailText.textContent = data.text;
                    detailText.style.opacity = '1';
                    detailText.style.transition = 'opacity 1s ease';
                }, 400);

                // Update background atmosphere
                bgOverlay.style.background = data.gradient;
                if (data.bgUrl) {
                    bgImage.style.backgroundImage = data.bgUrl;
                }

                // Switch view
                switchSection(hubSection, detailSection);
            }
        });
    });
});
