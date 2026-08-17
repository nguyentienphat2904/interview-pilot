package com.interviewpilot.ai.exception;

import com.interviewpilot.common.response.ErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;

@Slf4j
public class AiServiceException extends RuntimeException {
    public AiServiceException(String message) {super(message);}
    public AiServiceException(String message, Throwable cause) {super(message, cause);}
}
