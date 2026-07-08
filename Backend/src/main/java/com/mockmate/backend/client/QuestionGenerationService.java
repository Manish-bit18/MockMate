package com.mockmate.backend.client;

import com.mockmate.backend.entity.Interview;
import com.mockmate.backend.entity.Question;

import java.util.List;

public interface QuestionGenerationService {

    List<Question> generateQuestions(Interview interview, List<String> technologies, int numberOfQuestions);
}
