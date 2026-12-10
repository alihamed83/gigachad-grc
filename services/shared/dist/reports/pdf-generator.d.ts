/**
 * PDF Report Generator
 *
 * Generates compliance reports in PDF format for auditors and executives.
 * Uses PDFKit for pure Node.js PDF generation.
 */
import { Writable } from 'stream';
export interface ReportMetadata {
    title: string;
    subtitle?: string;
    organization: string;
    generatedBy: string;
    generatedAt: Date;
    reportType: 'compliance_summary' | 'framework_assessment' | 'risk_register' | 'audit_report' | 'control_status';
    frameworkName?: string;
    period?: {
        start: Date;
        end: Date;
    };
    confidential?: boolean;
}
export interface ComplianceSummaryData {
    overallScore: number;
    frameworkScores: Array<{
        name: string;
        score: number;
        totalControls: number;
        implementedControls: number;
    }>;
    controlsByStatus: {
        implemented: number;
        in_progress: number;
        not_started: number;
        not_applicable: number;
    };
    riskSummary: {
        total: number;
        byLevel: Record<string, number>;
        openCount: number;
    };
    evidenceSummary: {
        total: number;
        pendingReview: number;
        expiringSoon: number;
        expired: number;
    };
    recentActivity: Array<{
        action: string;
        entityType: string;
        entityName: string;
        timestamp: Date;
        user: string;
    }>;
}
export interface ControlStatusData {
    controls: Array<{
        controlId: string;
        title: string;
        category: string;
        status: string;
        owner?: string;
        lastTested?: Date;
        nextTestDue?: Date;
        evidenceCount: number;
    }>;
}
export interface RiskRegisterData {
    risks: Array<{
        riskId: string;
        title: string;
        category: string;
        status: string;
        inherentRisk: string;
        residualRisk: string;
        owner?: string;
        treatmentPlan?: string;
        lastReviewed?: Date;
    }>;
}
export interface FrameworkAssessmentData {
    frameworkName: string;
    frameworkVersion?: string;
    overallScore: number;
    requirements: Array<{
        reference: string;
        title: string;
        status: 'compliant' | 'partial' | 'non_compliant' | 'not_applicable' | 'not_assessed';
        mappedControls: number;
        implementedControls: number;
        gaps?: string[];
    }>;
    gapSummary: {
        compliant: number;
        partial: number;
        nonCompliant: number;
        notAssessed: number;
    };
}
/**
 * PDF Report Generator Class
 */
export declare class PDFReportGenerator {
    private doc;
    private pageNumber;
    private metadata;
    constructor(metadata: ReportMetadata);
    /**
     * Generate the PDF and return as buffer
     */
    generate(data: ComplianceSummaryData | ControlStatusData | RiskRegisterData | FrameworkAssessmentData): Promise<Buffer>;
    /**
     * Generate to a writable stream
     */
    generateToStream(data: ComplianceSummaryData | ControlStatusData | RiskRegisterData | FrameworkAssessmentData, stream: Writable): void;
    private addCoverPage;
    private generateComplianceSummary;
    private generateFrameworkAssessment;
    private generateRiskRegister;
    private generateControlStatus;
    private addNewPage;
    private addPageFooter;
    private addSectionHeader;
    private addScoreGauge;
    private addProgressBar;
    private addStatusBreakdown;
    private addRiskSummary;
    private addEvidenceSummary;
    private addGapSummary;
    private addActivityTable;
    private addRequirementsTable;
    private addRisksTable;
    private addControlsTable;
    private formatDate;
    private formatStatusLabel;
}
export default PDFReportGenerator;
//# sourceMappingURL=pdf-generator.d.ts.map