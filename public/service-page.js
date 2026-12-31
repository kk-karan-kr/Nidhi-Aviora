'use strict';

const sessions = {
  akashic: {
    title: 'Akashic Records Reading', eyebrow: 'SOUL PATH & INNER CLARITY', summary: "Reflect on your soul's journey, recurring patterns and the questions shaping your present.", image: '/client-images/altar.jpg', alt: 'A candlelit space for quiet spiritual reflection',
    paragraphs: ["An Akashic Records Reading offers a reflective connection with your soul's journey, bringing perspective to your purpose, next steps and patterns shaping the present.", 'The conversation can make room for recurring emotional or family themes, and for questions that are difficult to put into words. Together, you can notice what feels significant without rushing to force an answer.', 'The reading is held as a compassionate, confidential one-to-one space. You are invited to take time with the reflections and decide what feels meaningful for your own life.'],
    focus: ['Recurring emotional or family patterns that seem to return in different parts of life', 'Questions about purpose, direction or the meaning you are making of a current chapter', 'A reflective perspective on what is unfolding and which next step feels aligned'], explore: 'Bring a question, a recurring pattern or a sense that you are ready to understand your story from a new perspective. You can arrive with a clear intention or take a few minutes to find the question together.', fit: 'This reading may suit you if you are looking for reflection around a life question, a recurring theme or a next step. It can also be a place to pause and listen to what feels important beneath the immediate concern.', note: 'You choose what to bring into the conversation. There is no need to have your question perfectly formed, and you can take away only the reflections that feel useful to you.', steps: [['Set an intention', 'Share the question, pattern or life chapter you would like to reflect on. Niddhi can help you shape a starting point if you are still finding the words.'], ['Explore the reading', 'Use the reading as a reflective space to consider the themes and insights connected with your question, at a pace that gives you room to take them in.'], ['Gather what resonates', 'Pause over the reflections that feel meaningful and consider how they might inform your perspective or next step.']]
  },
  psychic: {
    title: 'Psychic Reading', eyebrow: 'INTUITION & INNER CLARITY', summary: 'Explore intuitive perspectives on life, relationships and the choices in front of you.', image: '/art/generated/celestial-eye.png', alt: 'Celestial eye illustration for intuitive reflection',
    paragraphs: ['A Psychic Reading is an intuitive spiritual session to reflect on patterns in your life, relationships and career. Bring the questions on your mind and consider possible next steps with a fresh perspective.', 'You might want to talk through a transition, a relationship dynamic or a choice that has been occupying your thoughts. The conversation follows the areas that feel most relevant to you rather than a fixed script.', 'Each confidential session is shaped around your questions and your own point of view. Intuitive reflections can offer material to consider, while the choices you make remain yours.'],
    focus: ['A change or decision that has been taking up your attention, including what feels uncertain about it', 'Patterns in relationships, family or work that you would like to look at from another angle', 'Possible next steps and perspectives that help you clarify what matters most to you'], explore: 'Start with the part of life where you would most welcome another perspective. You can describe what has happened so far, what you are weighing up and which questions you would like to make room for.', fit: 'This session may suit you when you want space to reflect on a choice, relationship or transition in your life. It is also an option if you have several questions and would like help deciding where to begin.', note: 'The conversation is shaped around your questions and moves at a pace that feels comfortable. You can ask for clarification, pause to reflect or shift focus as the session unfolds.', steps: [['Choose your question', 'Talk about the situation you are navigating and what you hope to gain from looking at it together.'], ['Consider intuitive reflections', 'Explore impressions connected with your question, keeping your own experience, values and judgment at the centre of the discussion.'], ['Name your perspective', 'Take a moment to sort through what felt relevant and what options or questions you want to carry into your everyday life.']]
  },
  hypnotherapy: {
    title: 'Hypnotherapy', eyebrow: 'EXPLORE THE SUBCONSCIOUS', summary: 'Explore subconscious patterns, recurring thoughts and emotional responses in a guided setting.', image: '/images/hypnotherapy-art.png', alt: 'Golden celestial artwork for inner exploration',
    paragraphs: ['Hypnotherapy offers a guided way to work with the subconscious and explore patterns and beliefs that may be holding you back. In a relaxed setting, you can reconnect with your strengths and consider new ways forward.', 'Sessions may blend hypnosis with mindset tools, NLP, somatic practices and intuitive energy work. The approach is selected around your needs, your intention and what feels comfortable to explore.', 'You remain part of the process throughout. Before any guided work begins, there is time to talk through your goal, ask questions and agree on a direction for the session.', 'The aim is to create space for greater awareness and new possibilities, with each session moving at a pace that feels manageable to you.'],
    focus: ['Habits, thoughts or emotional responses you want to understand with more curiosity', 'Confidence, calm and the personal resources you would like to reconnect with', 'A specific goal or change you want to work toward in a supported, guided setting'], explore: 'Talk through the change you would like to make and the thoughts, feelings or habits connected to it. You can describe what you have already tried and what you would like a different experience to feel like.', fit: 'Hypnotherapy may be worth exploring if you want guided support with a personal goal, a habit or a recurring response. An initial conversation can help you understand the approach and decide whether it feels like a comfortable fit.', note: 'You remain aware and involved throughout. Before beginning, you can discuss the approach, ask questions and agree on what you are comfortable exploring in the session.', steps: [['Talk through your goal', 'Share what you want to work on, what you have noticed so far and what you hope may feel different.'], ['Settle into guided work', 'With your agreement, use a relaxed and focused state to explore the intention with approaches chosen for your session.'], ['Reconnect and reflect', 'Return to the conversation, notice what stood out and discuss a simple way to carry your intention forward.']]
  },
  'past-life': {
    title: 'Past Life Regression Therapy', eyebrow: 'STORIES & SELF-EXPLORATION', summary: 'Explore the imagery and stories that arise in guided regression and what they mean to you.', image: '/client-images/altar.jpg', alt: 'A candle and journal arranged for quiet reflection',
    paragraphs: ['A guided journey into past-life imagery and your inner world can offer a fresh perspective on patterns, emotions and questions you carry today.', 'With gentle guidance, you are invited to notice the images, stories or feelings that arise and to stay curious about your own experience. There is no single way a session has to unfold.', 'After the guided part, there is room to reflect on what stood out and what personal meaning, if any, you would like to take from it. Sessions are available online or by phone.'],
    focus: ['Images, places or stories that arise naturally during a guided visualisation', 'Feelings or recurring themes that connect with questions in your present life', 'Personal meaning, self-understanding and what you choose to do with the experience'], explore: 'Arrive with a question or simply an openness to notice the images and feelings that come up during a guided session. Before starting, you can talk about what you are curious about and what would help you feel settled.', fit: 'This session may interest you if you are curious about guided imagery and want a thoughtful space for reflection. It can begin with a question, though you do not need to know what you expect to experience.', note: 'Experiences are personal and can vary. You can discuss expectations and ask questions before choosing to begin, then decide what meaning feels right for you.', steps: [['Settle and prepare', 'Discuss your intention, ask practical questions and take time to feel comfortable with the guided process.'], ['Follow the imagery', 'With gentle prompts, notice what comes to mind and describe your experience in your own words as the session progresses.'], ['Reflect on the story', 'Talk through what stood out, which feelings or themes remain with you and what you would like to make of the experience.']]
  },
  astrology: {
    title: 'Astrological Predictions', eyebrow: 'A CLEARER VIEW OF YOUR PATH', summary: 'Use your Vedic birth chart to reflect on timing, choices and the path ahead.', image: '/images/astro.png', alt: 'Astrological guidance artwork',
    paragraphs: ['Using your Vedic birth chart and planetary periods, a consultation explores strengths, patterns and your current phase. Astrology is offered as a guide for self-awareness: the stars indicate, they do not dictate.', 'You can bring questions about career, finances, relationships or an upcoming decision. The reading focuses on the parts of your chart that relate to the questions you want to discuss, rather than trying to cover everything at once.', 'Each private session is tailored to your birth details and questions. The conversation connects chart themes with your lived context and leaves room for you to decide what feels useful.'],
    focus: ['Patterns, strengths and themes shown in your Vedic birth chart', 'Planetary periods and how they may frame the phase you are moving through', 'Questions about work, relationships, finances or a choice you are considering'], explore: 'Share your birth details and the questions you would like to bring to the chart consultation. If there are several areas on your mind, we can identify which one feels most important to explore first.', fit: 'This consultation may suit you if you enjoy using astrology as one lens for reflection and self-awareness. It can offer structure for thinking about a current phase while keeping your own experience in view.', note: 'Astrology is offered as guidance for reflection. Your decisions and direction remain your own, and the discussion can stay focused on the questions you choose to bring.', steps: [['Share your details', 'Provide the birth information needed for the chart and explain the areas of life you would like the consultation to focus on.'], ['Read the relevant themes', 'Look at chart patterns and timing connected with your questions, then discuss how those themes relate to your current circumstances.'], ['Connect insight to choice', 'Summarise the ideas that feel relevant and consider how they might inform your thinking without taking away your agency.']]
  },
  mediumship: {
    title: 'Mediumship', eyebrow: 'A SPACE FOR CONNECTION', summary: 'A gentle, intuitive space for connection, reflection and personal meaning.', image: '/images/mediumship.png', alt: 'Softly lit artwork for reflection',
    paragraphs: ['Mediumship offers an intuitive space to explore a sense of connection with loved ones who have passed and the messages that may arise.', 'The session is held with empathy and care, with room for remembrance, feelings and personal reflection. You can share as much or as little as you wish about the person or connection on your mind.', 'A private session moves at your pace. The intention is to make space for comfort and meaning while respecting your experience and the way you choose to understand it.'],
    focus: ['A person, memory or sense of connection you would like to hold in mind', 'Intuitive impressions and reflections that may feel personally meaningful', 'A gentle space for feelings, questions, remembrance and comfort'], explore: 'Let Niddhi know what you hope to explore, while keeping the conversation gentle and grounded in your comfort. You do not have to share more personal detail than you want to.', fit: 'You may be drawn to this session when you are seeking a compassionate space for connection and reflection. It is also okay to come with uncertainty and simply talk about what you are hoping the session might offer.', note: 'There is room to pause, ask questions or guide the conversation in a direction that feels right for you. Your beliefs and personal experience are treated with respect.', steps: [['Set a comfortable pace', 'Share what you feel ready to share and talk about any boundaries or questions before the session moves further.'], ['Make room for impressions', 'Explore intuitive impressions and memories gently, allowing time to notice what feels significant to you.'], ['Reflect with care', 'Discuss what you want to remember from the experience and take a quiet moment to consider its personal meaning.']]
  },
  vaastu: {
    title: 'Vaastu', eyebrow: 'HARMONY IN YOUR SPACE', summary: 'Consider the directions, layout and elements of your space with practical guidance.', image: '/images/vastu.png', alt: 'Vaastu space and direction artwork',
    paragraphs: ["Rooted in India's traditional science of space, Vaastu considers directions, layout and the five elements to support a more balanced environment.", 'A consultation can look at a home or workplace in relation to how you use it and what you would like the space to support. The conversation considers the existing layout instead of assuming that a complete redesign is needed.', 'You receive practical recommendations to consider for your circumstances, whether you are planning a new space or looking for thoughtful adjustments to one you already have.'],
    focus: ['The layout, entrances and everyday use of your home or workplace', 'Directions and the relationship between the space and the five elements', 'Practical adjustments that take your goals, routines and existing layout into account'], explore: 'Share what kind of space you want to review and what you would like it to support in everyday life. Details about the layout, room use and your main concerns can help shape a focused consultation.', fit: 'A Vaastu consultation may suit you if you are planning a space or looking for ways to bring more balance to one. It can also be useful when you want to discuss practical options before making changes.', note: 'Recommendations are discussed with your space and practical circumstances in mind. You can ask which suggestions are priorities and which may be considered over time.', steps: [['Describe the space', 'Talk through whether you are looking at a home or workplace, how it is used and what you would like to improve.'], ['Review the layout', 'Consider the layout, directions and relevant Vaastu principles in relation to your goals and day-to-day routines.'], ['Plan practical options', 'Discuss recommendations that fit your circumstances and identify changes you may want to consider first.']]
  },
  numerology: {
    title: 'Numerology', eyebrow: 'INSIGHT THROUGH NUMBERS', summary: 'Explore the patterns in your name and birth date for personal reflection and direction.', image: '/images/numerology.png', alt: 'Numerology session artwork',
    paragraphs: ['Numerology explores patterns in your birth date and name to offer insight into your strengths, motivations and personal direction.', 'A reading can look at core numbers and personal cycles, then connect those themes to the parts of life you want to discuss. You might bring questions about work, relationships, a change or the qualities you want to develop.', 'The numbers offer a symbolic framework for reflection. The conversation gives you room to decide which ideas resonate with your own experience and which do not.'],
    focus: ['Core patterns connected with your name and birth date, and the qualities they may bring into view', 'Personal cycles and how they can offer a prompt to reflect on the phase you are in', 'Questions about direction, work, relationships or changes you are currently considering'], explore: 'Bring your name, birth date and the areas of life where you would value a fresh perspective. You can also mention what you are hoping to understand, so the reading can centre on questions that matter to you.', fit: 'Numerology may interest you if you enjoy exploring symbolic patterns as a prompt for self-reflection. It gives you a structured way to consider strengths, motivations and personal cycles without treating a number as a fixed outcome.', note: 'Insights are offered as a reflective lens. Take forward the ideas that feel useful to you and leave room for your own judgment and lived experience.', steps: [['Bring your details', 'Share the name and birth date you would like to use, along with the questions or themes you want the reading to address.'], ['Explore your number patterns', 'Review the relevant numbers and cycles, discussing what they may suggest as prompts for reflection.'], ['Relate the themes to you', 'Connect the reading with your own experience and identify any ideas that feel useful for the choices ahead.']]
  },
  aura: {
    title: 'Aura Reading', eyebrow: 'LISTEN TO YOUR ENERGY', summary: 'Reflect on your energy, personal boundaries and your sense of connection.', image: '/art/generated/celestial-eye.png', alt: 'Celestial illustration for energy reflection',
    paragraphs: ['An Aura Reading offers a reflective space to consider your energy, personal boundaries and the way you experience connection with yourself and the world around you.', 'You can bring observations about how you have been feeling, situations that leave you energised or drained, or questions about the way you relate to people and spaces.', 'The session invites curiosity rather than a right or wrong answer. It gives you time to notice what feels relevant and consider how you want to care for your own boundaries.'],
    focus: ['How your energy and attention feel across different parts of your day', 'Personal boundaries and the ways you experience connection with people or places', 'Themes you want to reflect on with curiosity, without needing to arrive at a fixed conclusion'], explore: 'Begin with how you have been feeling and any questions around energy, boundaries or connection. Specific moments from your everyday life can help make the reflection feel grounded in your own experience.', fit: 'This session may suit you if you are curious about energy practices and want time for personal reflection. It can be a gentle starting point when you want to pay closer attention to how different situations affect you.', note: 'There is no right answer to arrive at. Your own perspective is welcome throughout, and you can choose which reflections feel useful to explore further.', steps: [['Notice what is present', 'Talk about how you have been feeling lately and the situations or relationships you would like to bring into focus.'], ['Explore energy themes', 'Make space for impressions around boundaries, connection and your experience of different environments.'], ['Choose a grounding reflection', 'Consider what you noticed and identify a small, practical way to honour your needs or boundaries.']]
  },
  money: {
    title: 'Money Abundance Healing', eyebrow: 'BELIEFS & PERSONAL PATTERNS', summary: 'Explore your relationship with money, the beliefs you carry and patterns you want to understand.', image: '/art/generated/handmade-paper.png', alt: 'Warm handmade paper texture',
    paragraphs: ['Money Abundance Healing creates space to reflect on your relationship with money, the beliefs you carry and the patterns you would like to understand.', 'The conversation may touch on messages you learned earlier in life, feelings that come up around earning or spending, and the way those ideas influence your choices today.', 'Rather than aiming for a one-size-fits-all answer, the session focuses on your intentions and helps you consider what a more conscious relationship with money could mean for you.'],
    focus: ['Beliefs and feelings that surface around earning, spending, saving or receiving', 'Money patterns you have noticed and want to understand with more compassion', 'What a grounded, intentional relationship with abundance could look like in your own life'], explore: 'Share what you notice in your relationship with money and what you would like to understand better. You can begin with a specific situation or with a broader feeling that you want to explore.', fit: 'This session may suit you if you want a supportive space to reflect on money beliefs and personal patterns. It can help you slow down and name the ideas that influence how you feel about financial choices.', note: 'The conversation is centred on reflection and your intentions for the session. It is a space to explore personal beliefs, not financial planning or investment advice.', steps: [['Name the pattern', 'Describe a money-related situation or belief that you would like to look at more closely.'], ['Trace the meaning', 'Explore where the belief may come from and how it shapes your feelings, choices or sense of possibility today.'], ['Consider a new response', 'Reflect on what you want your relationship with money to feel like and identify a small next step that fits your values.']]
  }
};

const sessionFaqs = {
  akashic: [['Do I need a specific question?', 'No. A question can help give the reading a starting point, but you can also arrive with a broader feeling and shape your intention during the conversation.'], ['What themes can I bring?', 'You may bring questions about purpose, recurring patterns, family themes or a decision in front of you. The reading stays centred on what feels relevant to your present life.'], ['How should I use the reflections afterward?', 'Take time to consider what resonated and what did not. You decide which ideas, if any, you want to carry into your next steps.']],
  psychic: [['Can I bring more than one question?', 'Yes. It can help to choose the question that feels most pressing first. If time allows, the conversation can also touch on related themes.'], ['Will the reading tell me exactly what to do?', 'The session offers intuitive reflections to consider, not instructions or guarantees. Your own values, judgment and circumstances remain central to any decision.'], ['What if I am unsure where to start?', 'You can describe what has been on your mind lately. Together, you can find a useful starting point instead of needing a perfectly formed question.']],
  hypnotherapy: [['Will I be aware during hypnosis?', 'Hypnosis is a guided state of focused attention and relaxation. You remain involved in the process, can respond, and can speak up or pause if you need to.'], ['What should I bring to a session?', 'Bring a goal or an area you want to work on, along with any questions about the approach. The first conversation can help clarify your intention.'], ['Are the sessions the same for everyone?', 'No. The conversation and tools are shaped around your needs and comfort. You can discuss what feels appropriate before any guided exercise begins.']],
  'past-life': [['Do I have to believe in past lives?', 'No particular belief is required. You can approach the imagery as a personal experience and decide for yourself what meaning, if any, it holds.'], ['What if I do not see clear images?', 'People experience guided visualisation in different ways. You may notice a feeling, a thought, a scene or very little imagery; the session can work with what you do notice.'], ['Can I pause during the process?', 'Yes. The session is guided at your pace, and you can speak, ask for a pause or stop whenever you want. Your comfort and choice matter throughout.']],
  astrology: [['What birth details are useful?', 'A Vedic chart consultation generally uses your birth date, birth time and birth place. If you are unsure of the time, mention that before the session so expectations can be discussed.'], ['Can I focus on one topic?', 'Yes. Bring a question about work, relationships, finances or another area. Sharing your priorities helps keep the conversation centred on what matters to you.'], ['Are predictions fixed outcomes?', 'The consultation treats astrology as a reflective guide to themes and timing, not as a guarantee. Your circumstances, choices and actions remain part of your path.']],
  mediumship: [['Do I need to bring information about someone?', 'You can share a name or a memory if you wish, but you do not have to provide personal details. Talk about what feels comfortable before the session begins.'], ['What if the session feels emotional?', 'There is room to pause and take time with your feelings. You can ask to change direction or stop; the conversation respects your boundaries.'], ['How should I understand what comes through?', 'You are free to reflect on impressions in your own way. The session makes room for personal meaning without asking you to accept anything that does not feel right.']],
  vaastu: [['What information should I prepare?', 'It can help to have a floor plan or a clear description of the layout, room directions and how each area is used. Share what is available and ask what else may help.'], ['Do I need to make major changes?', 'Recommendations can be discussed in relation to the space you already have. You can ask about practical options and decide what is realistic for your home or workplace.'], ['Can a consultation cover a workplace?', 'Yes. You can discuss a home, workplace or another space and explain how it is used, along with your goals for it.']],
  numerology: [['Which details are used in a reading?', 'A reading commonly looks at your name and birth date. You can ask beforehand which details are useful for the questions you want to explore.'], ['Can numerology help with a specific decision?', 'It can offer themes for reflection around a question, but it does not make a decision for you. Your priorities and real-world circumstances remain important.'], ['Do numbers define my future?', 'Numbers are used as a symbolic lens, not as a fixed label or guaranteed outcome. You can decide which interpretations connect with your experience.']],
  aura: [['What happens in an Aura Reading?', 'The session offers a reflective conversation about energy, boundaries and connection. You can share what you have noticed and explore impressions at a comfortable pace.'], ['Do I need to know about energy work?', 'No. You can arrive with curiosity and ask questions about the approach. The conversation can begin with everyday experiences rather than specialist knowledge.'], ['Will I receive practical takeaways?', 'You can reflect on what felt relevant and consider small ways to honour your boundaries or needs. Any next step is chosen by you.']],
  money: [['What money patterns can I bring?', 'You might talk about feelings around earning, spending, saving or receiving, or beliefs you notice in a particular situation. The focus is on understanding your experience.'], ['Will this session give financial advice?', 'No. This is a reflective session about personal beliefs and patterns, not financial planning, investment recommendations or promises about outcomes.'], ['Do I need to share exact financial details?', 'Only share what feels relevant and comfortable. You can explore a belief or feeling without disclosing private figures or information you prefer to keep private.']]
};

const sessionOfferings = {
  akashic: [
    ['Past-life connections', 'Reflect on images, stories or themes that arise in the reading and explore the personal meaning they may hold for questions in your present life. There is room to stay curious without needing to treat every impression as a literal answer.'],
    ['Karmic patterns', 'Bring a situation that seems to repeat across different parts of life. Together, look at the feelings, choices and expectations around it, then consider what a more conscious response could look like for you.'],
    ['Soul relationships', 'Explore a relationship that feels especially meaningful, including the emotional bonds, recurring dynamics and lessons you associate with it. The conversation can help you reflect on what the connection brings up for you now.'],
    ['Life lessons', 'Give attention to the chapter you are moving through and what it may be teaching you about your needs, values or boundaries. Make space to notice what you want to carry forward and what you may be ready to release.'],
    ['Recurring challenges', 'Look beneath a challenge that keeps returning and notice the beliefs, reactions or circumstances that may be connected with it. Use those reflections to find a fresh perspective and identify a manageable next step.'],
    ['Spiritual growth and purpose', 'Reflect on what gives your life a sense of meaning and where you feel drawn to grow. Explore how your intentions, strengths and everyday choices might help you move toward a direction that feels more aligned.']
  ],
  psychic: [
    ['Clairvoyant impressions', 'Explore visual imagery or symbolic impressions that may arise around the questions you bring.'],
    ['Clairaudient impressions', 'Reflect on words, phrases or sounds that may come through as part of an intuitive reading.'],
    ['Clairsentient impressions', 'Notice feelings or intuitive sensations and consider how they may relate to your situation.'],
    ['Relationships and connection', 'Bring a relationship question and reflect on its patterns, communication and possible next steps.'],
    ['Career and direction', 'Explore choices at work, transitions or the direction you are considering for your next chapter.'],
    ['A question on your mind', 'Use the session to focus on a specific concern or decision and make room for another perspective.']
  ],
  hypnotherapy: [
    ['Fears and phobias', 'Explore the responses connected with a fear and discuss supportive ways to approach your personal goal.'],
    ['Trauma healing and recovery', 'Discuss whether gentle, paced hypnotherapy work may be appropriate alongside the support already in place.'],
    ['Alcohol and drug addiction support', 'Reflect on habits and motivation as a complementary part of recovery with suitable qualified medical or addiction support.'],
    ['Personal wellbeing', 'Make space to work on confidence, calm, self-belief or the everyday patterns you would like to shift.'],
    ['Career stress and direction', 'Explore confidence, focus, motivation or beliefs that show up around work and professional change.'],
    ['Relationship healing', 'Reflect on recurring relationship patterns, communication, boundaries and the changes you want to make.'],
    ['Sexual dysfunction and intimacy', 'Privately explore confidence, emotional factors and intimacy concerns, and discuss whether this approach is suitable for you.'],
    ['Trauma from violence', 'Explore whether carefully paced work may support reflection alongside appropriate trauma-informed professional care.']
  ],
  'past-life': [
    ['Guided inner imagery', 'Use a calm guided process to notice images, scenes or feelings that arise in your own experience.'],
    ['Recurring emotions', 'Explore feelings or reactions that seem familiar and reflect on the meaning they hold for you today.'],
    ['Relationship themes', 'Consider the stories and symbols that arise around connection, trust or important relationships.'],
    ['Personal lessons', 'Reflect on themes of courage, change, forgiveness or growth that emerge during the experience.'],
    ['Meaning and integration', 'Take time after the guided journey to discuss what stood out and what you want to carry forward.']
  ],
  astrology: [
    ['Marriage and relationships', 'Explore relationship themes in your chart and bring questions about connection, partnership or timing.'],
    ['Career and business', 'Reflect on professional strengths, work patterns and the questions shaping your career or business plans.'],
    ['Wealth and finances', 'Consider chart themes connected with resources and financial decisions as one perspective for reflection.'],
    ['Progeny and family', 'Bring questions about family life and progeny to a thoughtful discussion of relevant chart themes.'],
    ['Important life transitions', 'Explore timing and planetary influences around a transition or chapter of change in your life.'],
    ['Personal strengths and challenges', 'Look at qualities and growth areas in your birth chart and how they connect with your current questions.']
  ],
  mediumship: [
    ['Spirit communication', 'Explore intuitive impressions and a sense of connection in a session shaped around your comfort.'],
    ['Remembering a loved one', 'Bring a memory or person to mind and make room for reflection, meaning and remembrance.'],
    ['Questions and impressions', 'Discuss what you notice during the session and decide for yourself what feels personally significant.'],
    ['A gentle, private space', 'Set your boundaries, ask questions and move at a pace that feels right for you.']
  ],
  vaastu: [
    ['Vaastu consultation', 'Review the layout, directions and everyday use of a home or workplace in relation to your goals.'],
    ['Astro Vaastu', 'Explore a combined perspective on your space and astrological context, with the discussion tailored to your questions.'],
    ['Home and workplace balance', 'Consider practical recommendations for the spaces where you live, work, rest or gather.'],
    ['Layout and direction', 'Bring a floor plan or describe the rooms and directions you would like to understand more clearly.'],
    ['Practical recommendations', 'Discuss possible changes in the context of your existing space, routines and practical needs.']
  ],
  numerology: [
    ['Name analysis', 'Explore the number patterns associated with your name and the qualities they may prompt you to reflect on.'],
    ['Name correction', 'Discuss name spelling options through a numerology lens and consider what feels appropriate to you.'],
    ['Birth-date numbers', 'Look at core numbers connected with your birth date and reflect on strengths, motivations and personal cycles.'],
    ['Personal and professional direction', 'Bring a question about work, relationships or a change and consider relevant number themes.'],
    ['Choosing a name or spelling', 'If you are considering a name or spelling change, explore the numerology perspective without pressure to decide.']
  ],
  aura: [
    ['Energy and everyday patterns', 'Reflect on situations that leave you feeling engaged, settled, tired or in need of a pause.'],
    ['Personal boundaries', 'Explore how you experience boundaries and what helps you feel more grounded in different settings.'],
    ['Connection with people and places', 'Consider the way environments and relationships affect your sense of connection and comfort.'],
    ['Personal reflection', 'Bring your own observations and make space to notice what feels useful to you.']
  ],
  money: [
    ['Beliefs about money', 'Name messages or assumptions about money that you would like to understand more clearly.'],
    ['Earning, spending and receiving', 'Reflect on feelings and habits connected with earning, spending, saving or accepting support.'],
    ['Recurring money patterns', 'Explore repeated reactions around money and the experiences or beliefs that may sit behind them.'],
    ['A more intentional relationship', 'Consider what feeling grounded and intentional with money could mean in your everyday life.']
  ]
};

const key = document.body.dataset.session || new URLSearchParams(window.location.search).get('session');
const session = sessions[key];
if (!session) {
  window.location.replace('/services.html');
} else {
  document.title = `${session.title} | Niddhi Aviora Hypnotherapy`;
  document.querySelector('#service-eyebrow').textContent = session.eyebrow;
  document.querySelector('#service-title').textContent = session.title;
  document.querySelector('#service-heading').textContent = session.title;
  document.querySelector('#service-summary').textContent = session.summary;
  document.querySelector('#service-image').src = session.image;
  document.querySelector('#service-image').alt = session.alt;
  const copy = document.querySelector('#service-copy');
  session.paragraphs.forEach((paragraph) => {
    const element = document.createElement('p');
    element.textContent = paragraph;
    copy.append(element);
  });
  document.querySelector('#service-explore-intro').textContent = session.explore;
  document.querySelector('#service-flow-title').textContent = `${session.title}, at your pace.`;
  document.querySelector('#service-flow-intro').textContent = `This ${session.title.toLowerCase()} session takes shape around your questions, comfort and intentions.`;
  document.querySelector('#service-fit-title').textContent = `Could ${session.title} be a fit for you?`;
  document.querySelector('#service-fit-copy').textContent = session.fit;
  document.querySelector('#service-note').textContent = session.note;
  document.querySelector('#service-offerings-intro').textContent = `Choose a theme that feels relevant, or use it as a starting point for your ${session.title.toLowerCase()} session.`;
  const offerings = document.querySelector('#service-offerings');
  sessionOfferings[key].forEach(([title, description], index) => {
    const card = document.createElement('article');
    card.className = 'av-reveal is-visible';
    const number = document.createElement('span');
    number.className = 'av-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const copy = document.createElement('p');
    copy.textContent = description;
    const book = document.createElement('a');
    book.className = 'av-button';
    book.href = `/services.html?service=${encodeURIComponent(session.title)}#book`;
    book.textContent = 'BOOK A SESSION ↗';
    card.append(number, heading, copy, book);
    offerings.append(card);
  });
  const stepTargets = [
    ['#service-step-one-title', '#service-step-one-copy'],
    ['#service-step-two-title', '#service-step-two-copy'],
    ['#service-step-three-title', '#service-step-three-copy']
  ];
  session.steps.forEach(([title, description], index) => {
    document.querySelector(stepTargets[index][0]).textContent = title;
    document.querySelector(stepTargets[index][1]).textContent = description;
  });
  const faqList = document.querySelector('#service-faqs');
  sessionFaqs[key].forEach(([question, answer]) => {
    const item = document.createElement('details');
    item.className = 'av-session-question av-reveal is-visible';
    const summary = document.createElement('summary');
    summary.textContent = question;
    const response = document.createElement('p');
    response.textContent = answer;
    item.append(summary, response);
    faqList.append(item);
  });
  const focus = document.querySelector('#service-focus');
  session.focus.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'av-reveal is-visible';
    const number = document.createElement('span');
    number.className = 'av-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const heading = document.createElement('h3');
    heading.textContent = item;
    card.append(number, heading);
    focus.append(card);
  });
  document.querySelector('#service-enquire').href = `/services.html?service=${encodeURIComponent(session.title)}#book`;
}
