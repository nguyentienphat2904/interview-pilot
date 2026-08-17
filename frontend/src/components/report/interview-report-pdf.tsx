import { FinalReport, JobDescription } from "@/types/interview-session";
import {
    Document,
    Font,
    Page,
    StyleSheet,
    Text,
    View,
} from "@react-pdf/renderer";

interface InterviewReportPDFProps {
    report: FinalReport;
    jobDescription: JobDescription;
}

Font.register({
    family: "Be Vietnam Pro",
    fonts: [
        {
            src: "/fonts/be-vietnam-pro-vietnamese-400-normal.woff",
            fontWeight: 400,
        },
        {
            src: "/fonts/be-vietnam-pro-vietnamese-500-normal.woff",
            fontWeight: 500,
        },
        {
            src: "/fonts/be-vietnam-pro-vietnamese-600-normal.woff",
            fontWeight: 600,
        },
        {
            src: "/fonts/be-vietnam-pro-vietnamese-700-normal.woff",
            fontWeight: 700,
        },
    ],
});

const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontSize: 10,
        fontFamily: "Be Vietnam Pro",
        color: "#111827",
    },

    header: {
        marginBottom: 24,
    },

    title: {
        fontSize: 24,
        fontWeight: 700,
        marginBottom: 6,
    },

    subtitle: {
        fontSize: 10,
        color: "#6B7280",
    },

    section: {
        marginTop: 20,
    },

    sectionTitle: {
        fontSize: 14,
        fontWeight: 600,
        marginBottom: 10,
    },

    roleBox: {
        padding: 12,
        border: "1 solid #E5E7EB",
        borderRadius: 6,
        marginTop: 12,
    },

    label: {
        fontSize: 8,
        color: "#6B7280",
        marginBottom: 4,
        textTransform: "uppercase",
    },

    role: {
        fontSize: 12,
        fontWeight: "bold",
    },

    scoreBox: {
        padding: 16,
        border: "1 solid #E5E7EB",
        borderRadius: 6,
        marginTop: 12,
    },

    score: {
        fontSize: 28,
        fontWeight: "bold",
    },

    scoreLabel: {
        fontSize: 9,
        color: "#6B7280",
        marginTop: 3,
    },

    categoryGrid: {
        display: "flex",
        flexDirection: "column",
        gap: 8,
    },

    categoryRow: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
        border: "1 solid #E5E7EB",
        borderRadius: 5,
    },

    categoryName: {
        fontSize: 10,
        fontWeight: "bold",
    },

    categoryScore: {
        fontSize: 10,
        fontWeight: "bold",
    },

    columns: {
        display: "flex",
        flexDirection: "row",
        gap: 12,
    },

    column: {
        flex: 1,
        padding: 12,
        border: "1 solid #E5E7EB",
        borderRadius: 6,
    },

    bullet: {
        fontSize: 9,
        lineHeight: 1.5,
        marginBottom: 5,
    },

    nextStep: {
        display: "flex",
        flexDirection: "row",
        marginBottom: 7,
    },

    nextStepNumber: {
        width: 18,
        fontWeight: "bold",
    },

    nextStepText: {
        flex: 1,
        fontSize: 9,
        lineHeight: 1.5,
    },

    question: {
        marginTop: 16,
        padding: 14,
        border: "1 solid #E5E7EB",
        borderRadius: 6,
    },

    questionHeader: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },

    questionNumber: {
        fontSize: 8,
        color: "#6B7280",
        textTransform: "uppercase",
    },

    questionScore: {
        fontSize: 11,
        fontWeight: "bold",
    },

    questionText: {
        fontSize: 11,
        fontWeight: 600,
        lineHeight: 1.4,
        marginBottom: 12,
    },

    subsection: {
        marginTop: 10,
    },

    subsectionTitle: {
        fontSize: 8,
        fontWeight: "bold",
        color: "#6B7280",
        textTransform: "uppercase",
        marginBottom: 5,
    },

    answer: {
        fontSize: 9,
        fontWeight: 400,
        lineHeight: 1.5,
    },

    betterAnswer: {
        fontSize: 9,
        lineHeight: 1.5,
        padding: 9,
        backgroundColor: "#F3F4F6",
        borderRadius: 4,
    },

    footer: {
        position: "absolute",
        bottom: 20,
        left: 40,
        right: 40,
        textAlign: "left",
        fontSize: 8,
        color: "#9CA3AF",
    },
});

function BulletList({
    items,
}: {
    items: string[];
}) {
    return (
        <View>
            {items.map((item, index) => (
                <Text
                    key={index}
                    style={styles.bullet}
                >
                    • {item}
                </Text>
            ))}
        </View>
    );
}

export function InterviewReportPDF({
    report,
    jobDescription,
}: InterviewReportPDFProps) {
    return (
        <Document
            title="Interview Report"
            author="InterviewPilot"
        >
            <Page
                size="A4"
                style={styles.page}
            >
                {/* Header */}

                <View style={styles.header}>
                    <Text style={styles.title}>
                        Interview Report
                    </Text>

                    <Text style={styles.subtitle}>
                        Generated by InterviewPilot
                    </Text>

                    <View style={styles.roleBox}>
                        <Text style={styles.label}>
                            Target Role
                        </Text>

                        <Text style={styles.role}>
                            {jobDescription.position}
                        </Text>
                    </View>
                </View>

                {/* Overall Score */}

                <View>
                    <Text style={styles.sectionTitle}>
                        Overall Performance
                    </Text>

                    <View style={styles.scoreBox}>
                        <Text style={styles.score}>
                            {report.overallScore.toFixed(1)} / 10
                        </Text>

                        <Text style={styles.scoreLabel}>
                            Overall Interview Score
                        </Text>
                    </View>
                </View>

                {/* Category Scores */}

                {report.categoryScores.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            Performance by Category
                        </Text>

                        <View style={styles.categoryGrid}>
                            {report.categoryScores.map(
                                (category) => (
                                    <View
                                        key={category.category}
                                        style={styles.categoryRow}
                                    >
                                        <Text
                                            style={
                                                styles.categoryName
                                            }
                                        >
                                            {category.category}
                                        </Text>

                                        <Text
                                            style={
                                                styles.categoryScore
                                            }
                                        >
                                            {category.score.toFixed(
                                                1,
                                            )}{" "}
                                            / 10
                                        </Text>
                                    </View>
                                ),
                            )}
                        </View>
                    </View>
                )}

                {/* Strengths / Areas */}

                <View style={styles.section}>
                    <View style={styles.columns}>
                        <View style={styles.column}>
                            <Text style={styles.sectionTitle}>
                                Strengths
                            </Text>

                            <BulletList
                                items={report.strengths}
                            />
                        </View>

                        <View style={styles.column}>
                            <Text style={styles.sectionTitle}>
                                Areas to Improve
                            </Text>

                            <BulletList
                                items={report.areasToImprove}
                            />
                        </View>
                    </View>
                </View>

                {/* Recommended Next Steps */}

                {report.recommendedNextSteps.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            Recommended Next Steps
                        </Text>

                        {report.recommendedNextSteps.map(
                            (step, index) => (
                                <View
                                    key={index}
                                    style={styles.nextStep}
                                >
                                    <Text
                                        style={
                                            styles.nextStepNumber
                                        }
                                    >
                                        {index + 1}.
                                    </Text>

                                    <Text
                                        style={
                                            styles.nextStepText
                                        }
                                    >
                                        {step}
                                    </Text>
                                </View>
                            ),
                        )}
                    </View>
                )}

                <Text style={styles.footer} fixed>
                    © 2026 Nguyen Tien Phat · InterviewPilot
                </Text>
            </Page>

            {/* Question Reviews */}

            <Page
                size="A4"
                style={styles.page}
                wrap
            >
                <Text style={styles.sectionTitle}>
                    Question-by-question Feedback
                </Text>

                {report.questionReviews.map(
                    (review, index) => (
                        <View
                            key={review.questionId}
                            style={styles.question}
                            wrap
                        >
                            <View style={styles.questionHeader}>
                                <Text
                                    style={
                                        styles.questionNumber
                                    }
                                >
                                    Question {index + 1}
                                </Text>

                                <Text
                                    style={
                                        styles.questionScore
                                    }
                                >
                                    {review.score.toFixed(1)} / 10
                                </Text>
                            </View>

                            <Text style={styles.questionText}>
                                {review.question}
                            </Text>

                            {/* User Answer */}

                            <View style={styles.subsection}>
                                <Text
                                    style={
                                        styles.subsectionTitle
                                    }
                                >
                                    Your Answer
                                </Text>

                                <Text style={styles.answer}>
                                    {review.userAnswer}
                                </Text>
                            </View>

                            {/* Strengths */}

                            {review.strengths.length > 0 && (
                                <View
                                    style={styles.subsection}
                                >
                                    <Text
                                        style={
                                            styles.subsectionTitle
                                        }
                                    >
                                        Strengths
                                    </Text>

                                    <BulletList
                                        items={
                                            review.strengths
                                        }
                                    />
                                </View>
                            )}

                            {/* Improvements */}

                            {review.areasToImprove.length >
                                0 && (
                                    <View
                                        style={styles.subsection}
                                    >
                                        <Text
                                            style={
                                                styles.subsectionTitle
                                            }
                                        >
                                            Improvements
                                        </Text>

                                        <BulletList
                                            items={
                                                review.areasToImprove
                                            }
                                        />
                                    </View>
                                )}

                            {/* Better Answer */}

                            <View style={styles.subsection}>
                                <Text
                                    style={
                                        styles.subsectionTitle
                                    }
                                >
                                    Better Answer
                                </Text>

                                <Text
                                    style={
                                        styles.betterAnswer
                                    }
                                >
                                    {review.betterAnswer}
                                </Text>
                            </View>

                            {/* Tips */}

                            {review.improvementTips.length >
                                0 && (
                                    <View
                                        style={styles.subsection}
                                    >
                                        <Text
                                            style={
                                                styles.subsectionTitle
                                            }
                                        >
                                            Improvement Tips
                                        </Text>

                                        <BulletList
                                            items={
                                                review.improvementTips
                                            }
                                        />
                                    </View>
                                )}
                        </View>
                    ),
                )}

                <Text style={styles.footer} fixed>
                    © 2026 Nguyen Tien Phat · InterviewPilot
                </Text>
            </Page>
        </Document>
    );
}