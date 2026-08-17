package com.interviewpilot.document.parser;

import com.interviewpilot.common.exception.BadRequestException;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class PdfTextExtractor {
    public String extract(byte[] pdfBytes) {
        try (PDDocument document = Loader.loadPDF(pdfBytes)) {
            PDFTextStripper textStripper = new PDFTextStripper();
            String extractedText = textStripper.getText(document);
            if (extractedText == null || extractedText.isBlank()) {
                throw new BadRequestException("The PDF does not contain readable text");
            }
            return extractedText.trim();
        } catch (IOException exception) {
            throw new BadRequestException("Failed to read PDF file");
        }
    }
}
