export async function POST(request: Request) {
  try {
    const payload = await request.json().catch(() => null);

    // Validate request structure

    if (
      !payload ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      return Response.json(
        { success: false },
        { status: 400 }
      );
    }

    const {
      booking,
      language,
      consent,
      contactWebsite,
    } = payload;

    // Honeypot anti-spam protection

    if (
      typeof contactWebsite !== 'string' ||
      contactWebsite !== ''
    ) {
      return Response.json(
        { success: false },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;
  
      if (!token || !chatId) {
        return Response.json(
          { success: false },
          { status: 500 }
        );
      }
  
      if (
        !booking ||
        typeof booking !== 'object' ||
        Array.isArray(booking) ||
        consent !== true
      ) {
        return Response.json(
          { success: false },
          { status: 400 }
        );
      }
  
      const value = (key: string) => {
        const field = booking[key];
  
        return typeof field === 'string'
          ? field.trim()
          : '';
      };
  
      const show = (key: string) => value(key) || 'Не указано';
  
      const packages: Record<string, string> = {
        justLove: 'Just Love',
        loveStory: 'Love Story',
        dreamWedding: 'Dream Wedding',
        undecided: 'Нужна помощь с выбором',
      };
  
      if (
        !Object.hasOwn(packages, value('package')) ||
        !value('name') ||
        !value('contactValue') ||
        !value('contactMethod') ||
        !value('photographyType') ||
        !value('duration') ||
        !value('city')
      ) {
        return Response.json(
          { success: false },
          { status: 400 }
        );
      }
  
      const message = `
  💍 WEDDING STORIES
  Новая заявка на фотосъёмку
  
  📦 ПАКЕТ УСЛУГ
  ${packages[value('package')]}
  
  📷 ФОТОСЪЁМКА
  Тип: ${show('photographyType')}
  Продолжительность: ${show('duration')}
  
  📍 ДАТА И МЕСТО
  Дата: ${show('weddingDate')}
  Город: ${show('city')}
  Локация: ${show('location')}
  
  ✨ ПОЖЕЛАНИЯ
  ${show('wishes')}
  
  👤 КЛИЕНТ
  Имя: ${show('name')}
  Метод связи: ${show('contactMethod')}
  Контакт: ${show('contactValue')}
  
  🕐 УДОБНОЕ ВРЕМЯ ДЛЯ СВЯЗИ
  Дата: ${show('preferredDate')}
  Время: ${show('preferredTime')}
  Часовой пояс: ${show('timezone')}
  
  📱 АЛЬТЕРНАТИВНАЯ СВЯЗЬ
  Метод: ${show('alternativeMethod')}
  Контакт: ${show('alternativeContact')}
  
  🌐 Язык: ${
    typeof language === 'string' &&
    ['en', 'ru', 'es', 'no'].includes(language)
      ? language.toUpperCase()
      : 'Не указан'
  }
  `;
  
      if (message.length > 4096) {
        return Response.json(
          { success: false },
          { status: 400 }
        );
      }
  
      const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
          }),
          signal: AbortSignal.timeout(10000),
        }
      );
  
      const result = await response.json();
  
      if (!response.ok || !result.ok) {
        return Response.json(
          { success: false },
          { status: 502 }
        );
      }
  
      return Response.json({
        success: true,
      });
  
    } catch {
      return Response.json(
        { success: false },
        { status: 500 }
      );
    }
  }