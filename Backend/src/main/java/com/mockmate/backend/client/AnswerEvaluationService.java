package com.mockmate.backend.client;

import com.mockmate.backend.entity.Question;

public interface AnswerEvaluationService {

    EvaluationResult evaluate(Question question, String answerText);
}
