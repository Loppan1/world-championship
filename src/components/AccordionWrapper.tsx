import * as Accordion from "@radix-ui/react-accordion";

const AccordionWrapper = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <Accordion.Root type="single" collapsible className="accordion-root">
    <Accordion.Item value="item">
      <Accordion.Header>
        <Accordion.Trigger className="accordion-trigger">
          <span>{title}</span>
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="accordion-content">
        {children}
      </Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
);

export default AccordionWrapper;
