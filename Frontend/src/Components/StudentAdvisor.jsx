import React, { useState } from 'react';

const ADVICE_BY_GRADE = {
  excellent: [
    'Perfect score! Share your study strategy with classmates.',
    'You mastered this - help tutor someone struggling.',
    'Top marks! Consider challenging advanced problems.',
    'Outstanding! You are setting the class standard.'
  ],
  good: [
    'Solid performance! Consistent practice got you here.',
    'Great job! One more step to excellence.',
    'You nailed this! Keep that study rhythm going.',
    'Good work! Your preparation paid off.'
  ],
  improve: [
    'Close to great! Extra practice will push you over.',
    'Good base! Daily 30min revision will boost you.',
    'Almost there! Model papers will perfect your prep.',
    'Solid passing! Focus on weak chapters next time.'
  ],
  focus: [
    'This needs work. Daily reading + notes will help.',
    'Passing mark! Group study will accelerate progress.',
    'Room to grow. Teacher extra classes recommended.',
    'Focus needed. Practice past questions daily.'
  ],
  critical: [
    'Immediate attention! Start with basics today.',
    'Urgent! Form study group or get tutor help.',
    'Red alert! Daily 1hr minimum practice needed.',
    'Critical! Talk to teacher for remediation plan.'
  ]
};


const getRandomAdvice = (gradeArray) => gradeArray[Math.floor(Math.random() * gradeArray.length)];


const generateFeedback = (marksList, studentName) => {
  const name = studentName || 'Student';
  const scores = marksList.map(m => ({
    subject: m.course_name,
    code: m.course_id,
    category: m.category,
    score: parseInt(m.marks),
    total: parseInt(m.total_marks) || 100
  }));

  const avg = Math.round(scores.reduce((s, m) => s + m.score, 0) / scores.length);
  const passed = scores.filter(m => m.score >= 50).length;
  const excellent = scores.filter(m => m.score >= 80);
  const needsFocus = scores.filter(m => m.score < 50);
  const canImprove = scores.filter(m => m.score >= 50 && m.score < 65);

  let greeting = '';
  if (avg >= 75) greeting = `Hi ${name}! Excellent performance!`;
  else if (avg >= 55) greeting = `Hi ${name}! Good work, keep going!`;
  else greeting = `Hi ${name}! Let\'s improve together!`;

  const quote = getRandomAdvice(ADVICE_BY_GRADE.excellent); // fallback
  return { greeting, avg, passed, total: scores.length, excellent, needsFocus, canImprove, quote };
};


const SubjectFeedbackCard = ({ subject, code, category, score, total }) => {
  let adviceArray;
  if (score >= 80) adviceArray = ADVICE_BY_GRADE.excellent;
  else if (score >= 65) adviceArray = ADVICE_BY_GRADE.good;
  else if (score >= 50) adviceArray = ADVICE_BY_GRADE.improve;
  else if (score >= 35) adviceArray = ADVICE_BY_GRADE.focus;
  else adviceArray = ADVICE_BY_GRADE.critical;
  
  const advice = getRandomAdvice(adviceArray);
  
  let cfg = {
    bg: '#E1F5EE', titleColor: '#085041', msgColor: '#0F6E56',
    title: `Great - ${subject}`
  };
  
  if (score < 35) {
    cfg = { bg: '#FCEBEB', titleColor: '#501313', msgColor: '#791F1F', title: `Urgent - ${subject}` };
  } else if (score < 50) {
    cfg = { bg: '#FAEEDA', titleColor: '#633806', msgColor: '#854F0B', title: `Focus - ${subject}` };
  } else if (score < 65) {
    cfg = { bg: '#E6F1FB', titleColor: '#0C447C', msgColor: '#185FA5', title: `Improve - ${subject}` };
  }

  return (
    <div style={{ background: cfg.bg, borderRadius: 8, padding: '12px 16px', marginBottom: 10 }}>
      <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 600, color: cfg.titleColor }}>
        {cfg.title}
      </p>
      <p style={{ margin: 0, fontSize: 13, color: cfg.msgColor, lineHeight: 1.5 }}>
        <strong>Score:</strong> {score}/{total} | <strong>Solution:</strong> {advice}
      </p>
    </div>
  );
};



const StudentAdvisor = ({ marksList, studentName }) => {
  const [feedback, setFeedback] = useState(null);
  const [visible, setVisible] = useState(false);

  if (!marksList || marksList.length === 0) return null;

  const handleClick = () => {
    const result = generateFeedback(marksList, studentName);
    setFeedback(result);
    setVisible(true);
  };

  return (
    <div style={{
      background: 'white',
      border: '1px solid #e8e8e8',
      borderRadius: 12,
      marginTop: 20
    }}>
      <div style={{ background: '#EEEDFE', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 8, background: '#AFA9EC',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18
        }}>
          📊
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: '#3C3489' }}>
            Performance Advisor
          </p>
          <p style={{ margin: '2px 0 0', fontSize: 12, color: '#534AB7' }}>
            Personalized feedback
          </p>
        </div>
      </div>

      <div style={{ padding: 20 }}>
        <button onClick={handleClick} style={{
          width: '100%',
          padding: '12px 0',
          background: '#7F77DD',
          color: 'white',
          border: 'none',
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          cursor: 'pointer'
        }}>
          {visible ? '🔄 Refresh feedback' : '📋 Get my performance feedback'}
        </button>

        {visible && feedback && (
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 16, fontWeight: 600, color: '#222', marginBottom: 12 }}>
              {feedback.greeting}
            </p>
            <div style={{ background: '#EEEDFE', borderRadius: 8, padding: '12px 16px', marginBottom: 18 }}>
              <p style={{ margin: 0, fontSize: 13, color: '#3C3489', fontStyle: 'italic' }}>
                "{feedback.quote}"
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
              <div style={{ flex: 1, textAlign: 'center', background: '#f8f9fa', borderRadius: 8, padding: '12px' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#2c3e50' }}>{feedback.avg}</div>
                <div style={{ fontSize: 12, color: '#7f8c8d' }}>Average</div>
              </div>
              <div style={{ flex: 1, textAlign: 'center', background: '#f8f9fa', borderRadius: 8, padding: '12px' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#27ae60' }}>{feedback.passed}/{feedback.total}</div>
                <div style={{ fontSize: 12, color: '#7f8c8d' }}>Passed</div>
              </div>
              <div style={{ flex: 1, textAlign: 'center', background: '#f8f9fa', borderRadius: 8, padding: '12px' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#3498db' }}>{feedback.excellent.length}</div>
                <div style={{ fontSize: 12, color: '#7f8c8d' }}>Excellent</div>
              </div>
            </div>

            {feedback.excellent.map((m, i) => (
              <SubjectFeedbackCard key={i} type="excellent" subject={m.subject} code={m.code} category={m.category} score={m.score} total={m.total} />
            ))}
            {feedback.canImprove.map((m, i) => (
              <SubjectFeedbackCard key={i} type="canImprove" subject={m.subject} code={m.code} category={m.category} score={m.score} total={m.total} />
            ))}
            {feedback.needsFocus.map((m, i) => (
              <SubjectFeedbackCard key={i} type="focus" subject={m.subject} code={m.code} category={m.category} score={m.score} total={m.total} />
            ))}

            {feedback.needsFocus.length === 0 && feedback.canImprove.length === 0 && (
              <div style={{ background: '#E1F5EE', borderRadius: 8, padding: '12px 16px' }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#085041' }}>Outstanding!</p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#0F6E56' }}>
                  Performing above expectations in all subjects.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAdvisor;

