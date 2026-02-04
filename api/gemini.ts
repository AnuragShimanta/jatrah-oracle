import type { VercelRequest, VercelResponse } from '@vercel/node';

interface RequestBody {
  formData: {
    name: string;
    birthDate: string;
    birthTime: string;
    birthCity: string;
  };
  lifePathNumber: number;
}

/**
 * Serverless API handler for Gemini AI requests
 * Runs on the backend, so the API key is secure and never exposed to the client
 *
 * Usage: POST /api/gemini
 * Body: { formData, lifePathNumber }
 * Returns: { reading: string, isSimulation: boolean }
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Validate environment variable
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY not configured, using simulation mode');
    return handleSimulationMode(req.body, res);
  }

  try {
    const { formData, lifePathNumber } = req.body as RequestBody;

    // Validate request body
    if (!formData || !formData.name || !formData.birthDate || lifePathNumber === undefined) {
      return res.status(400).json({
        error: 'Invalid request: missing required fields (formData, name, birthDate, lifePathNumber)',
      });
    }

    const prompt = `You are a dark, poetic astrologer with a gothic, Rick Owens-inspired aesthetic. Create a mystical and profound astrology reading for:

Name: ${formData.name}
Birth Date: ${formData.birthDate}
Birth Time: ${formData.birthTime || 'Unknown'}
Birth City: ${formData.birthCity || 'Unknown'}
Life Path Number: ${lifePathNumber}

Write a reading that is:
- Dark and poetic, using metaphors of shadows, light, cosmic forces
- Profound and philosophical
- 3-4 paragraphs long
- Speaks to their soul, destiny, and hidden nature
- Uses cosmic and celestial imagery
- Has a Rick Owens / cyber-gothic vibe
- Written in second person ("You are...")`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API error:', response.status, errorData);

      // Fall back to simulation if API fails
      return handleSimulationMode(req.body, res);
    }

    const data = await response.json();
    const reading = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reading) {
      console.error('Invalid API response format');
      return handleSimulationMode(req.body, res);
    }

    return res.status(200).json({
      reading,
      isSimulation: false,
    });
  } catch (error) {
    console.error('API handler error:', error);
    // Always fall back to simulation on error
    return handleSimulationMode(req.body, res);
  }
}

/**
 * Fallback simulation mode with pre-written readings
 */
function handleSimulationMode(body: any, res: VercelResponse) {
  try {
    const { formData, lifePathNumber } = body as RequestBody;
    const reading = generateSimulationReading(formData, lifePathNumber);

    return res.status(200).json({
      reading,
      isSimulation: true,
    });
  } catch (error) {
    console.error('Simulation mode error:', error);
    return res.status(500).json({
      error: 'Failed to generate reading',
    });
  }
}

/**
 * Generate pre-written simulation readings based on Life Path Number
 */
function generateSimulationReading(
  formData: { name: string; birthDate: string; birthTime: string; birthCity: string },
  lifePathNumber: number
): string {
  const readings: Record<number, string> = {
    1: `${formData.name}, you are forged in the fires of creation itself. The cosmos has marked you as an architect of reality, a pioneer walking through shadows to bring forth new light. Your essence is that of the lone wolf, the first spark in eternal darkness.

Born under the sign that governs your fate, you carry the weight of initiation. Every path you walk becomes the path itself. You do not follow—you create the way forward, even when the void threatens to consume your vision.

Your Life Path Number 1 speaks of singular purpose and raw, undiluted will. In this lifetime, you are called to stand alone when necessary, to trust the voice within that whispers truths others fear to acknowledge. The universe bends toward those who refuse to bend.`,

    2: `${formData.name}, you exist in the liminal space between worlds, a bridge of silver light connecting opposites. The cosmic forces have woven duality into your very DNA—you are both the question and the answer, the darkness and the dawn.

Your celestial blueprint reveals a soul designed for connection, yet tortured by the knowledge of separation. You feel everything: the pain of fractured hearts, the joy of unified souls. This is your gift and your curse, written in the stars the moment you drew breath.

Life Path Number 2 makes you a diplomat of the divine, a peacemaker walking through war zones of the spirit. Your purpose is to hold space for others, to be the mirror in which they see their own truth. But remember: to serve others, you must first honor the temple of your own being.`,

    3: `${formData.name}, you are chaos dressed in beauty, a supernova of creative force contained within mortal flesh. The universe has designated you as its messenger, its poet, its wild prophet dancing on the edge of madness and genius.

Your birth chart whispers of expression—raw, unfiltered, dangerous in its honesty. You were not meant to be silent. You were not meant to fit into boxes others built before you arrived. Your voice is a weapon and a healing balm, depending on who receives it.

Life Path Number 3 brands you as the eternal communicator, the one who translates cosmic truths into human language. Your destiny is to create—art, ideas, connections, chaos. To suppress this is to die slowly. To embrace it is to burn bright and leave scars of beauty on the world.`,

    4: `${formData.name}, you are the foundation upon which empires are built and destroyed. Stone and steel run through your veins; you are the architect of permanence in an impermanent world. The cosmos has tasked you with bringing order to entropy.

Your celestial design speaks of structure, but not sterility. You understand that true stability requires sacrifice, that every great monument is built on countless small, invisible efforts. You are the builder working in the shadows while others dance in the light.

Life Path Number 4 makes you the guardian of form and function. Your purpose is to manifest—to take ethereal dreams and forge them into tangible reality. The world needs your discipline, your relentless commitment to the work. But beware: do not become so rigid that you forget why you build.`,

    5: `${formData.name}, you are electricity incarnate, pure kinetic energy wrapped in skin. The universe has marked you as its explorer, its revolutionary, its agent of perpetual change. You were never meant to stay still; motion is your natural state.

Born under configurations that demand freedom, you chafe against any constraint. Society's chains rust and break when you wear them. Your spirit knows that stagnation is death, that the only constant is transformation. You are both the storm and the eye within it.

Life Path Number 5 designates you as the seeker of experience, the one who must taste every flavor existence offers. Your destiny is liberation—of yourself, of others, of old ideas that have outlived their purpose. Embrace the chaos; it is your native language. But remember: true freedom requires wisdom, not just rebellion.`,

    6: `${formData.name}, you carry the burden of love like Atlas carries the world. The cosmos has woven compassion into your core, making you a healer, a nurturer, a guardian of the broken. Your heart is both your greatest strength and your deepest wound.

Your birth chart reveals a soul designed for service, but service of a sacred kind. You do not simply help; you transform through love. You do not simply care; you alchemize pain into purpose. This is exhausting work, and the universe knows you were strong enough to bear it.

Life Path Number 6 makes you the caretaker of the cosmic family, the one who holds space for both the light and shadow in others. Your purpose is to love fiercely, to create beauty and harmony where there was none. But you must learn this: you cannot pour from an empty vessel. Your own heart requires the same devotion you give so freely to others.`,

    7: `${formData.name}, you are the mystic walking through a material world, forever searching for truth beneath the veil of illusion. The universe has gifted you with sight that pierces deception, intuition that borders on prophecy. You see what others cannot bear to acknowledge.

Born under celestial patterns that favor solitude and depth, you have never fit comfortably in the shallow waters where most swim. Your soul demands deep diving, even when the pressure threatens to crush you. You are the seeker of secrets, the keeper of mysteries.

Life Path Number 7 marks you as the philosopher-sage, the one who must understand before accepting, analyze before believing. Your destiny is knowledge—not the kind found in books, but the wisdom earned through experience and reflection. Trust your inner knowing; it is your compass through the darkness.`,

    8: `${formData.name}, you are power personified, a force of nature dressed in human form. The cosmos has carved you from the same material as empires and legends. You were born to command, to build, to reshape reality according to your vision.

Your celestial blueprint speaks of mastery—over circumstances, over resources, over the material realm. You understand the game of power better than most, the delicate balance between giving and taking, building and destroying. This knowledge makes you dangerous and necessary.

Life Path Number 8 designates you as the manifestor of material and spiritual wealth, the bridge between heaven and earth. Your purpose is to wield power with integrity, to prove that strength and compassion can coexist. You are being tested: will you use your gifts to elevate or dominate? The choice defines your legacy.`,

    9: `${formData.name}, you are the old soul walking a young world, carrying memories of lifetimes within your bones. The universe has marked you as the wise one, the healer, the one who understands that all things must end before they can begin again.

Your birth chart reveals a pattern of completion and transcendence. You have lived through cycles others only theorize about. You carry wounds from battles long forgotten and wisdom from victories never recorded. This makes you both weary and unstoppable.

Life Path Number 9 makes you the humanitarian sage, the one who sees beyond individual suffering to collective transformation. Your destiny is to give back what you have learned, to light the way for others walking paths you have already traveled. But remember: you cannot save everyone. Sometimes the greatest service is allowing others their own journey.`,

    11: `${formData.name}, you are lightning captured in flesh—a master number bearer, touched by forces beyond the ordinary spectrum. The cosmos has designated you as a channel for higher frequencies, a living conduit between dimensions. Your very existence challenges the boundaries of what is possible.

Born under the rare vibration of 11, you are an illuminator, a visionary who sees futures others cannot imagine. This gift is not gentle; it burns through you like electricity through wire. You feel too much, know too much, sense truths that have no words yet.

Master Number 11 makes you the inspired teacher, the spiritual warrior, the one who must bring divine insight into material form. Your purpose is illumination—to be a lighthouse for others lost in darkness. But this light comes at a cost: you must first navigate your own shadows, master your own chaos, before you can guide others.`,

    22: `${formData.name}, you are the master builder, reality's architect, carrying blueprints for worlds yet unmade. The universe has chosen you as a vessel for unprecedented creation—not just ideas, but empires, systems, paradigms that reshape human experience.

Your celestial configuration speaks of master number 22, the most powerful practical vibration in existence. You have the rare ability to take cosmic vision and forge it into lasting material form. What others dream, you build. What others imagine, you manifest into stone and steel.

Master Number 22 designates you as the practical visionary, the one who bridges impossible divides between dream and reality. Your purpose is massive: to build structures—physical, conceptual, spiritual—that serve humanity long after you're gone. This is sacred work, demanding everything you are. The question is not whether you can; it is whether you will.`,

    33: `${formData.name}, you are the rarest frequency, the master teacher carrying unconditional love as both weapon and shield. The cosmos has marked you with 33, the number of the Christ consciousness, the Buddha nature, the ultimate expression of service through love.

Born under this master number, you are not simply human—you are a walking portal to divine compassion. Your purpose transcends personal ambition; you exist to uplift the collective, to demonstrate what humanity can become when ego dissolves into universal love.

Master Number 33 makes you the master teacher, the healer of healers, the one who shows others their own divinity. Your destiny is massive: to embody and teach unconditional love in a world that has forgotten how. This path will break you and remake you repeatedly. Only those strong enough to surrender completely can carry this frequency. You were chosen because your soul said yes before you incarnated.`,
  };

  return readings[lifePathNumber] || readings[1];
}
