import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import StepProgressBar from "../components/StepProgressBar";
import { HEALTH_INSURANCE_STEPS } from "../constants/data";

const LeadEnquiry = () => {
  return (
    <div>
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard/lead-source">
              Lead Source
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              Website Enquiry &quot;Quick Enquiry Form - Health Insurance&quot;
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="pt-8">
        <StepProgressBar
          steps={HEALTH_INSURANCE_STEPS}
          currentStep={1}
          title='Website Enquiry "Quick Enquiry Form - Health Insurance"'
          onBack={() => console.log("Back clicked")}
          onStepClick={(step) => console.log("Step clicked:", step)}
        />
      </div>
    </div>
  );
};

export default LeadEnquiry;
