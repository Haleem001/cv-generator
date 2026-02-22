import React, { useState, useCallback } from 'react';
import {
  Container,
  Title,
  Paper,
  TextInput,
  Textarea,
  Button,
  Group,
  Stack,
  Grid,
  Card,
  Text,
  Divider,
  ActionIcon,
  Box,
  Badge,
  Select,
  SegmentedControl,
} from '@mantine/core';
import { IconPlus, IconTrash, IconDownload, IconEye, IconEdit, IconPalette } from '@tabler/icons-react';

// Theme definitions
const themes = [
  { value: 'classic', label: 'Classic', description: 'Traditional professional layout' },
  { value: 'modern', label: 'Modern', description: 'Clean and minimal design' },
  { value: 'creative', label: 'Creative', description: 'Colorful and unique layout' },
  { value: 'professional', label: 'Professional', description: 'Corporate style design' },
  { value: 'compact', label: 'Compact', description: 'Space-efficient layout' }
];

const CVGenerator = () => {
  const [activeTab, setActiveTab] = useState('edit');
  const [selectedTheme, setSelectedTheme] = useState('classic');
  const [cvData, setCvData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    languages: []
  });

  const [skillText, setSkillText] = useState('');
  const [languageText, setLanguageText] = useState('');
  const [languageLevel, setLanguageLevel] = useState('');

  const updatePersonalInfo = (field, value) => {
    setCvData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  // stable id generator
  const generateId = useCallback(() => {
    return (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.floor(Math.random()*100000)}`;
  }, []);

  const addExperience = useCallback(() => {
    const newExp = {
      id: String(generateId()),
      company: '',
      position: '',
      duration: '',
      description: ''
    };
    setCvData(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
  }, [generateId]);

  const updateExperience = useCallback((id, field, value) => {
    setCvData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  }, []);

  const removeExperience = useCallback((id) => {
    setCvData(prev => ({ ...prev, experience: prev.experience.filter(exp => exp.id !== id) }));
  }, []);

  const addEducation = useCallback(() => {
    const newEdu = {
      id: String(generateId()),
      institution: '',
      degree: '',
      duration: '',
      description: ''
    };
    setCvData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  }, [generateId]);

  const updateEducation = useCallback((id, field, value) => {
    setCvData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  }, []);

  const removeEducation = useCallback((id) => {
    setCvData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  }, []);

  const addSkill = useCallback(() => {
    const value = skillText.trim();
    if (!value) return;
    setCvData(prev => ({
      ...prev,
      skills: [...prev.skills, { id: String(generateId()), name: value }]
    }));
    setSkillText('');
  }, [skillText, generateId]);

  const removeSkill = useCallback((id) => {
    setCvData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== id)
    }));
  }, []);

  const addLanguage = useCallback(() => {
    const name = languageText.trim();
    const level = languageLevel.trim();
    if (!name || !level) return;
    setCvData(prev => ({
      ...prev,
      languages: [...prev.languages, { 
        id: String(generateId()), 
        name,
        level
      }]
    }));
    setLanguageText('');
    setLanguageLevel('');
  }, [languageText, languageLevel, generateId]);

  const removeLanguage = useCallback((id) => {
    setCvData(prev => ({
      ...prev,
      languages: prev.languages.filter(lang => lang.id !== id)
    }));
  }, []);

  const generatePDF = () => {
    // Create a new window with just the CV content
    const cvContent = document.getElementById('cv-preview');
    if (!cvContent) {
      // If we're on the edit tab, temporarily switch to preview to generate content
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = `
        <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 210mm; margin: 0 auto;">
          <div style="margin-bottom: 40px;">
            <h1 style="color: #2563eb; font-size: 2.5rem; margin-bottom: 10px;">${cvData.personalInfo.fullName || 'Your Name'}</h1>
            <div style="margin-bottom: 15px;">
              <span style="font-size: 14px; margin-right: 20px;">${cvData.personalInfo.email}</span>
              <span style="font-size: 14px; margin-right: 20px;">${cvData.personalInfo.phone}</span>
              <span style="font-size: 14px;">${cvData.personalInfo.address}</span>
            </div>
            ${cvData.personalInfo.summary ? `<p style="font-size: 14px; line-height: 1.6;">${cvData.personalInfo.summary}</p>` : ''}
          </div>
          
          ${cvData.experience.length > 0 ? `
            <div style="margin-bottom: 40px;">
              <h2 style="color: #2563eb; font-size: 1.5rem; margin-bottom: 15px;">Experience</h2>
              ${cvData.experience.map(exp => `
                <div style="margin-bottom: 25px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="font-weight: 600; font-size: 16px;">${exp.position}</span>
                    <span style="font-size: 14px; color: #666;">${exp.duration}</span>
                  </div>
                  <div style="font-size: 14px; font-weight: 500; margin-bottom: 5px; color: #1976d2;">${exp.company}</div>
                  ${exp.description ? `<p style="font-size: 14px; line-height: 1.5;">${exp.description}</p>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
          
          ${cvData.education.length > 0 ? `
            <div style="margin-bottom: 40px;">
              <h2 style="color: #2563eb; font-size: 1.5rem; margin-bottom: 15px;">Education</h2>
              ${cvData.education.map(edu => `
                <div style="margin-bottom: 25px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="font-weight: 600; font-size: 16px;">${edu.degree}</span>
                    <span style="font-size: 14px; color: #666;">${edu.duration}</span>
                  </div>
                  <div style="font-size: 14px; font-weight: 500; margin-bottom: 5px; color: #1976d2;">${edu.institution}</div>
                  ${edu.description ? `<p style="font-size: 14px; line-height: 1.5;">${edu.description}</p>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
          
          ${cvData.skills.length > 0 ? `
            <div style="margin-bottom: 40px;">
              <h2 style="color: #2563eb; font-size: 1.5rem; margin-bottom: 15px;">Skills</h2>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${cvData.skills.map(skill => `<span style="background: #e3f2fd; padding: 4px 12px; border-radius: 16px; font-size: 14px;">${skill.name}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          
          ${cvData.languages.length > 0 ? `
            <div>
              <h2 style="color: #2563eb; font-size: 1.5rem; margin-bottom: 15px;">Languages</h2>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                ${cvData.languages.map(lang => `<div style="font-size: 14px;"><strong>${lang.name}</strong> - ${lang.level}</div>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
      
      const printWindow = window.open('', '', 'width=800,height=600');
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>CV - ${cvData.personalInfo.fullName || 'CV'}</title>
            <style>
              body { margin: 0; padding: 0; }
              @media print {
                @page { 
                  margin: 0.5in; 
                  size: A4;
                  /* Remove browser headers and footers */
                }
              }
              /* Hide any browser print headers/footers */
              @page { margin: 0.5in; }
              @page :first { margin-top: 0.5in; }
            </style>
          </head>
          <body>
            ${tempDiv.innerHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
      return;
    }
    
    // If CV preview is visible, use the print styles approach
    const printStyles = `
      @media print {
        body * {
          visibility: hidden;
        }
        #cv-preview, #cv-preview * {
          visibility: visible;
        }
        #cv-preview {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
        }
        @page {
          margin: 0.5in;
          size: A4;
          /* Remove default browser headers and footers */
        }
      }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.textContent = printStyles;
    document.head.appendChild(styleElement);
    
    window.print();
    
    setTimeout(() => {
      document.head.removeChild(styleElement);
    }, 100);
  };

  return (
    <Container size="xl" py="xl" className="app-shell">
      <Paper className="app-hero" p="xl" radius="xl" mb="lg">
        <Title className="app-title" mb="xs">
          Digital CV Generator
        </Title>
        <Text c="dimmed" ta="center">
          Build a polished CV and print it in A4 format with one click.
        </Text>
      </Paper>

      <Paper withBorder p="md" radius="lg" mb="md" className="control-panel">
      <Group justify="space-between" align="end" wrap="wrap" gap="md">
        <SegmentedControl
          value={activeTab}
          onChange={setActiveTab}
          data={[
            { label: 'Edit CV', value: 'edit' },
            { label: 'Preview CV', value: 'preview' }
          ]}
        />

        <Group>
        <Button
          variant={activeTab === 'edit' ? 'filled' : 'outline'}
          leftSection={<IconEdit size={16} />}
          onClick={() => setActiveTab('edit')}
        >
          Edit CV
        </Button>
        <Button
          variant={activeTab === 'preview' ? 'filled' : 'outline'}
          leftSection={<IconEye size={16} />}
          onClick={() => setActiveTab('preview')}
        >
          Preview CV
        </Button>
        <Button
          variant="outline"
          leftSection={<IconDownload size={16} />}
          onClick={generatePDF}
          disabled={!cvData.personalInfo.fullName}
        >
          Download PDF
        </Button>
        </Group>
      </Group>

      <Group justify="space-between" align="end" mt="md" wrap="wrap">
        <Select
          leftSection={<IconPalette size={16} />}
          label="Choose Theme"
          placeholder="Select a theme"
          value={selectedTheme}
          onChange={setSelectedTheme}
          data={themes}
          style={{ width: 230 }}
        />
        <Text size="xs" c="dimmed" style={{ maxWidth: 360 }}>
          Tip: For the cleanest print output, disable browser headers and footers in the print dialog.
        </Text>
      </Group>
      </Paper>

      {activeTab === 'edit' ? (
        <EditForm 
          cvData={cvData}
          updatePersonalInfo={updatePersonalInfo}
          addExperience={addExperience}
          updateExperience={updateExperience}
          removeExperience={removeExperience}
          addEducation={addEducation}
          updateEducation={updateEducation}
          removeEducation={removeEducation}
          skillText={skillText}
          setSkillText={setSkillText}
          addSkill={addSkill}
          removeSkill={removeSkill}
          languageText={languageText}
          setLanguageText={setLanguageText}
          languageLevel={languageLevel}
          setLanguageLevel={setLanguageLevel}
          addLanguage={addLanguage}
          removeLanguage={removeLanguage}
        />
      ) : (
        <CVPreview cvData={cvData} theme={selectedTheme} />
      )}
    </Container>
  );
};

const EditForm = ({ 
  cvData, 
  updatePersonalInfo, 
  addExperience, 
  updateExperience, 
  removeExperience,
  addEducation,
  updateEducation,
  removeEducation,
  skillText,
  setSkillText,
  addSkill,
  removeSkill,
  languageText,
  setLanguageText,
  languageLevel,
  setLanguageLevel,
  addLanguage,
  removeLanguage
}) => (
    <Stack gap="xl">
      {/* Personal Information */}
      <Card withBorder radius="lg" shadow="sm">
        <Title order={3} mb="md">Personal Information</Title>
        <Grid>
          <Grid.Col span={6}>
            <TextInput
              label="Full Name"
              placeholder="John Doe"
              value={cvData.personalInfo.fullName}
              onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Email"
              placeholder="john@example.com"
              value={cvData.personalInfo.email}
              onChange={(e) => updatePersonalInfo('email', e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Phone"
              placeholder="+1 234 567 8900"
              value={cvData.personalInfo.phone}
              onChange={(e) => updatePersonalInfo('phone', e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              label="Address"
              placeholder="123 Main St, City, Country"
              value={cvData.personalInfo.address}
              onChange={(e) => updatePersonalInfo('address', e.target.value)}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="Professional Summary"
              placeholder="Brief summary of your professional background..."
              rows={4}
              value={cvData.personalInfo.summary}
              onChange={(e) => updatePersonalInfo('summary', e.target.value)}
            />
          </Grid.Col>
        </Grid>
      </Card>

      {/* Experience */}
      <Card withBorder radius="lg" shadow="sm">
        <Group justify="space-between" mb="md">
          <Title order={3}>Experience</Title>
          <Button leftSection={<IconPlus size={16} />} onClick={addExperience}>
            Add Experience
          </Button>
        </Group>
        <Stack gap="md">
          {cvData.experience.map((exp) => (
            <Paper key={exp.id} p="md" withBorder>
              <Group justify="space-between" mb="sm">
                <Text size="sm" fw={500}>Experience Entry</Text>
                <ActionIcon color="red" onClick={() => removeExperience(exp.id)}>
                  <IconTrash size={16} />
                </ActionIcon>
              </Group>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Company"
                    placeholder="Company Name"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Position"
                    placeholder="Job Title"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <TextInput
                    label="Duration"
                    placeholder="Jan 2020 - Present"
                    value={exp.duration}
                    onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Textarea
                    label="Description"
                    placeholder="Describe your responsibilities and achievements..."
                    rows={3}
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          ))}
        </Stack>
      </Card>

      {/* Education */}
      <Card withBorder radius="lg" shadow="sm">
        <Group justify="space-between" mb="md">
          <Title order={3}>Education</Title>
          <Button leftSection={<IconPlus size={16} />} onClick={addEducation}>
            Add Education
          </Button>
        </Group>
        <Stack gap="md">
          {cvData.education.map((edu) => (
            <Paper key={edu.id} p="md" withBorder>
              <Group justify="space-between" mb="sm">
                <Text size="sm" fw={500}>Education Entry</Text>
                <ActionIcon color="red" onClick={() => removeEducation(edu.id)}>
                  <IconTrash size={16} />
                </ActionIcon>
              </Group>
              <Grid>
                <Grid.Col span={6}>
                  <TextInput
                    label="Institution"
                    placeholder="University Name"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                  />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Degree"
                    placeholder="Bachelor's in Computer Science"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <TextInput
                    label="Duration"
                    placeholder="2016 - 2020"
                    value={edu.duration}
                    onChange={(e) => updateEducation(edu.id, 'duration', e.target.value)}
                  />
                </Grid.Col>
                <Grid.Col span={12}>
                  <Textarea
                    label="Description"
                    placeholder="Additional details, honors, relevant coursework..."
                    rows={2}
                    value={edu.description}
                    onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                  />
                </Grid.Col>
              </Grid>
            </Paper>
          ))}
        </Stack>
      </Card>

      {/* Skills */}
      <Card withBorder radius="lg" shadow="sm">
        <Title order={3} mb="md">Skills</Title>
        <Group mb="md">
          <TextInput
            placeholder="Add a skill"
            style={{ flex: 1 }}
            value={skillText}
            onChange={(e) => setSkillText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
          />
          <Button leftSection={<IconPlus size={16} />} onClick={addSkill}>
            Add Skill
          </Button>
        </Group>
        <Group gap="xs">
          {cvData.skills.map((skill) => (
            <Badge
              key={skill.id}
              variant="filled"
              rightSection={
                <ActionIcon 
                  size="xs" 
                  color="blue" 
                  radius="xl" 
                  variant="transparent" 
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSkill(skill.id);
                  }}
                >
                  <IconTrash size={10} />
                </ActionIcon>
              }
              pr={3}
            >
              {skill.name}
            </Badge>
          ))}
        </Group>
      </Card>

      {/* Languages */}
      <Card withBorder radius="lg" shadow="sm">
        <Title order={3} mb="md">Languages</Title>
        <Group mb="md">
          <TextInput
            placeholder="Language"
            style={{ flex: 1 }}
            value={languageText}
            onChange={(e) => setLanguageText(e.target.value)}
          />
          <TextInput
            placeholder="Level (e.g., Native, Fluent)"
            style={{ flex: 1 }}
            value={languageLevel}
            onChange={(e) => setLanguageLevel(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addLanguage(); } }}
          />
          <Button leftSection={<IconPlus size={16} />} onClick={addLanguage}>
            Add Language
          </Button>
        </Group>
        <Stack gap="xs">
          {cvData.languages.map((lang) => (
            <Group key={lang.id} justify="space-between">
              <Text>
                <strong>{lang.name}</strong> - {lang.level}
              </Text>
              <ActionIcon color="red" onClick={() => removeLanguage(lang.id)}>
                <IconTrash size={16} />
              </ActionIcon>
            </Group>
          ))}
        </Stack>
      </Card>
    </Stack>
);

// Theme-specific styles
const getThemeStyles = (theme, customColors = {}) => {
  const styles = {
    classic: {
      primaryColor: '#2563eb',
      secondaryColor: '#1976d2',
      backgroundColor: '#ffffff',
      textColor: '#000000',
      accentColor: '#f8fafc'
    },
    modern: {
      primaryColor: '#6366f1',
      secondaryColor: '#4f46e5',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      accentColor: '#f1f5f9'
    },
    creative: {
      primaryColor: '#ec4899',
      secondaryColor: '#be185d',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      accentColor: '#fdf2f8'
    },
    professional: {
      primaryColor: '#059669',
      secondaryColor: '#047857',
      backgroundColor: '#ffffff',
      textColor: '#374151',
      accentColor: '#ecfdf5'
    },
    compact: {
      primaryColor: '#dc2626',
      secondaryColor: '#b91c1c',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      accentColor: '#fef2f2'
    }
  };
  
  const themeStyle = styles[theme] || styles.classic;
  
  // Override with custom colors if provided
  if (customColors.primaryColor) {
    themeStyle.primaryColor = customColors.primaryColor;
  }
  if (customColors.secondaryColor) {
    themeStyle.secondaryColor = customColors.secondaryColor;
  }
  
  // Generate accent color based on primary color if custom primary is used
  if (customColors.primaryColor) {
    // Create a lighter version of the primary color for accent
    const hex = customColors.primaryColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    themeStyle.accentColor = `rgba(${r}, ${g}, ${b}, 0.1)`;
  }
  
  return themeStyle;
};

const basePreviewStyle = {
  width: '210mm',
  minHeight: '297mm',
  margin: '0 auto',
  boxShadow: '0 20px 50px rgba(15, 23, 42, 0.12)',
};

const CVPreview = ({ cvData, theme = 'classic' }) => {
  const themeStyles = getThemeStyles(theme);

  // Render different layouts based on theme
  switch (theme) {
    case 'modern':
      return <ModernCV cvData={cvData} styles={themeStyles} />;
    case 'creative':
      return <CreativeCV cvData={cvData} styles={themeStyles} />;
    case 'professional':
      return <ProfessionalCV cvData={cvData} styles={themeStyles} />;
    case 'compact':
      return <CompactCV cvData={cvData} styles={themeStyles} />;
    default:
      return <ClassicCV cvData={cvData} styles={themeStyles} />;
  }
};

// Classic CV Layout (original)
const ClassicCV = ({ cvData, styles }) => (
    <Paper id="cv-preview" className="cv-sheet" p="xl" style={{ ...basePreviewStyle, fontFamily: 'Arial, sans-serif' }}>
      {/* Header */}
      <Box mb="xl">
        <Title order={1} mb="xs" style={{ color: styles.primaryColor, fontSize: '2.5rem' }}>
          {cvData.personalInfo.fullName || 'Your Name'}
        </Title>
        <Group gap="md" mb="md">
          <Text size="sm">{cvData.personalInfo.email}</Text>
          <Text size="sm">{cvData.personalInfo.phone}</Text>
          <Text size="sm">{cvData.personalInfo.address}</Text>
        </Group>
        {cvData.personalInfo.summary && (
          <Text size="sm" style={{ lineHeight: 1.6 }}>
            {cvData.personalInfo.summary}
          </Text>
        )}
      </Box>

      <Divider mb="lg" />

      {/* Experience */}
      {cvData.experience.length > 0 && (
        <Box mb="xl">
          <Title order={2} mb="md" style={{ color: styles.primaryColor, fontSize: '1.5rem' }}>
            Experience
          </Title>
          <Stack gap="lg">
            {cvData.experience.map((exp) => (
              <Box key={exp.id}>
                <Group justify="space-between" mb="xs">
                  <Text fw={600} size="md">{exp.position}</Text>
                  <Text size="sm" c="dimmed">{exp.duration}</Text>
                </Group>
                <Text size="sm" fw={500} mb="xs" style={{ color: styles.secondaryColor }}>
                  {exp.company}
                </Text>
                {exp.description && (
                  <Text size="sm" style={{ lineHeight: 1.5 }}>
                    {exp.description}
                  </Text>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Education */}
      {cvData.education.length > 0 && (
        <Box mb="xl">
          <Title order={2} mb="md" style={{ color: styles.primaryColor, fontSize: '1.5rem' }}>
            Education
          </Title>
          <Stack gap="lg">
            {cvData.education.map((edu) => (
              <Box key={edu.id}>
                <Group justify="space-between" mb="xs">
                  <Text fw={600} size="md">{edu.degree}</Text>
                  <Text size="sm" c="dimmed">{edu.duration}</Text>
                </Group>
                <Text size="sm" fw={500} mb="xs" style={{ color: styles.secondaryColor }}>
                  {edu.institution}
                </Text>
                {edu.description && (
                  <Text size="sm" style={{ lineHeight: 1.5 }}>
                    {edu.description}
                  </Text>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Skills */}
      {cvData.skills.length > 0 && (
        <Box mb="xl">
          <Title order={2} mb="md" style={{ color: styles.primaryColor, fontSize: '1.5rem' }}>
            Skills
          </Title>
          <Group gap="xs">
            {cvData.skills.map((skill) => (
              <Badge key={skill.id} variant="light" size="md">
                {skill.name}
              </Badge>
            ))}
          </Group>
        </Box>
      )}

      {/* Languages */}
      {cvData.languages.length > 0 && (
        <Box>
          <Title order={2} mb="md" style={{ color: styles.primaryColor, fontSize: '1.5rem' }}>
            Languages
          </Title>
          <Grid>
            {cvData.languages.map((lang) => (
              <Grid.Col key={lang.id} span={6}>
                <Text size="sm">
                  <strong>{lang.name}</strong> - {lang.level}
                </Text>
              </Grid.Col>
            ))}
          </Grid>
        </Box>
      )}
    </Paper>
);

// Modern CV Layout
const ModernCV = ({ cvData, styles }) => (
  <Paper id="cv-preview" className="cv-sheet" p="xl" style={{ ...basePreviewStyle, fontFamily: 'Inter, sans-serif', backgroundColor: styles.backgroundColor }}>
    {/* Header with side accent */}
    <Box style={{ borderLeft: `4px solid ${styles.primaryColor}`, paddingLeft: '20px' }} mb="xl">
      <Title order={1} mb="xs" style={{ color: styles.primaryColor, fontSize: '2.8rem', fontWeight: 300 }}>
        {cvData.personalInfo.fullName || 'Your Name'}
      </Title>
      <Group gap="lg" mb="md">
        <Text size="sm" style={{ color: styles.textColor }}>{cvData.personalInfo.email}</Text>
        <Text size="sm" style={{ color: styles.textColor }}>{cvData.personalInfo.phone}</Text>
        <Text size="sm" style={{ color: styles.textColor }}>{cvData.personalInfo.address}</Text>
      </Group>
      {cvData.personalInfo.summary && (
        <Text size="sm" style={{ lineHeight: 1.6, color: styles.textColor }}>
          {cvData.personalInfo.summary}
        </Text>
      )}
    </Box>

    {/* Experience */}
    {cvData.experience.length > 0 && (
      <Box mb="xl">
        <Box style={{ backgroundColor: styles.accentColor, padding: '8px 16px', marginBottom: '15px' }}>
          <Title order={2} style={{ color: styles.primaryColor, fontSize: '1.3rem', margin: 0 }}>
            EXPERIENCE
          </Title>
        </Box>
        <Stack gap="lg">
          {cvData.experience.map((exp) => (
            <Box key={exp.id} style={{ paddingLeft: '20px' }}>
              <Group justify="space-between" mb="xs">
                <Text fw={600} size="md" style={{ color: styles.textColor }}>{exp.position}</Text>
                <Text size="sm" c="dimmed">{exp.duration}</Text>
              </Group>
              <Text size="sm" fw={500} mb="xs" style={{ color: styles.secondaryColor }}>
                {exp.company}
              </Text>
              {exp.description && (
                <Text size="sm" style={{ lineHeight: 1.5, color: styles.textColor }}>
                  {exp.description}
                </Text>
              )}
            </Box>
          ))}
        </Stack>
      </Box>
    )}

    {/* Education */}
    {cvData.education.length > 0 && (
      <Box mb="xl">
        <Box style={{ backgroundColor: styles.accentColor, padding: '8px 16px', marginBottom: '15px' }}>
          <Title order={2} style={{ color: styles.primaryColor, fontSize: '1.3rem', margin: 0 }}>
            EDUCATION
          </Title>
        </Box>
        <Stack gap="lg">
          {cvData.education.map((edu) => (
            <Box key={edu.id} style={{ paddingLeft: '20px' }}>
              <Group justify="space-between" mb="xs">
                <Text fw={600} size="md" style={{ color: styles.textColor }}>{edu.degree}</Text>
                <Text size="sm" c="dimmed">{edu.duration}</Text>
              </Group>
              <Text size="sm" fw={500} mb="xs" style={{ color: styles.secondaryColor }}>
                {edu.institution}
              </Text>
              {edu.description && (
                <Text size="sm" style={{ lineHeight: 1.5, color: styles.textColor }}>
                  {edu.description}
                </Text>
              )}
            </Box>
          ))}
        </Stack>
      </Box>
    )}

    {/* Skills & Languages in two columns */}
    <Grid>
      <Grid.Col span={6}>
        {cvData.skills.length > 0 && (
          <Box mb="xl">
            <Box style={{ backgroundColor: styles.accentColor, padding: '8px 16px', marginBottom: '15px' }}>
              <Title order={2} style={{ color: styles.primaryColor, fontSize: '1.3rem', margin: 0 }}>
                SKILLS
              </Title>
            </Box>
            <Group gap="xs" style={{ paddingLeft: '20px' }}>
              {cvData.skills.map((skill) => (
                <Badge key={skill.id} variant="light" size="md" color={styles.primaryColor.replace('#', '')}>
                  {skill.name}
                </Badge>
              ))}
            </Group>
          </Box>
        )}
      </Grid.Col>
      <Grid.Col span={6}>
        {cvData.languages.length > 0 && (
          <Box>
            <Box style={{ backgroundColor: styles.accentColor, padding: '8px 16px', marginBottom: '15px' }}>
              <Title order={2} style={{ color: styles.primaryColor, fontSize: '1.3rem', margin: 0 }}>
                LANGUAGES
              </Title>
            </Box>
            <Stack gap="xs" style={{ paddingLeft: '20px' }}>
              {cvData.languages.map((lang) => (
                <Text key={lang.id} size="sm" style={{ color: styles.textColor }}>
                  <strong>{lang.name}</strong> - {lang.level}
                </Text>
              ))}
            </Stack>
          </Box>
        )}
      </Grid.Col>
    </Grid>
  </Paper>
);

// Creative CV Layout
const CreativeCV = ({ cvData, styles }) => (
  <Paper id="cv-preview" className="cv-sheet" p="xl" style={{ ...basePreviewStyle, fontFamily: 'Poppins, sans-serif' }}>
    {/* Creative Header with gradient background */}
    <Box style={{ 
      background: `linear-gradient(135deg, ${styles.primaryColor} 0%, ${styles.secondaryColor} 100%)`,
      padding: '30px',
      borderRadius: '15px',
      color: 'white',
      marginBottom: '30px'
    }}>
      <Title order={1} mb="md" style={{ fontSize: '3rem', fontWeight: 700, textAlign: 'center' }}>
        {cvData.personalInfo.fullName || 'Your Name'}
      </Title>
      <Group gap="xl" justify="center">
        <Text size="md">{cvData.personalInfo.email}</Text>
        <Text size="md">{cvData.personalInfo.phone}</Text>
        <Text size="md">{cvData.personalInfo.address}</Text>
      </Group>
      {cvData.personalInfo.summary && (
        <Text size="md" mt="md" style={{ lineHeight: 1.6, textAlign: 'center' }}>
          {cvData.personalInfo.summary}
        </Text>
      )}
    </Box>

    <Grid>
      <Grid.Col span={8}>
        {/* Experience */}
        {cvData.experience.length > 0 && (
          <Box mb="xl">
            <Title order={2} mb="lg" style={{ 
              color: styles.primaryColor, 
              fontSize: '1.8rem',
              borderBottom: `3px solid ${styles.primaryColor}`,
              paddingBottom: '5px'
            }}>
              Experience
            </Title>
            <Stack gap="lg">
              {cvData.experience.map((exp) => (
                <Box key={exp.id} style={{
                  backgroundColor: styles.accentColor,
                  padding: '20px',
                  borderRadius: '10px',
                  borderLeft: `5px solid ${styles.primaryColor}`
                }}>
                  <Group justify="space-between" mb="xs">
                    <Text fw={700} size="lg" style={{ color: styles.primaryColor }}>{exp.position}</Text>
                    <Badge variant="filled" color={styles.primaryColor.replace('#', '')}>{exp.duration}</Badge>
                  </Group>
                  <Text size="md" fw={600} mb="md" style={{ color: styles.secondaryColor }}>
                    {exp.company}
                  </Text>
                  {exp.description && (
                    <Text size="sm" style={{ lineHeight: 1.6 }}>
                      {exp.description}
                    </Text>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        {/* Education */}
        {cvData.education.length > 0 && (
          <Box mb="xl">
            <Title order={2} mb="lg" style={{ 
              color: styles.primaryColor, 
              fontSize: '1.8rem',
              borderBottom: `3px solid ${styles.primaryColor}`,
              paddingBottom: '5px'
            }}>
              Education
            </Title>
            <Stack gap="lg">
              {cvData.education.map((edu) => (
                <Box key={edu.id} style={{
                  backgroundColor: styles.accentColor,
                  padding: '20px',
                  borderRadius: '10px',
                  borderLeft: `5px solid ${styles.primaryColor}`
                }}>
                  <Group justify="space-between" mb="xs">
                    <Text fw={700} size="lg" style={{ color: styles.primaryColor }}>{edu.degree}</Text>
                    <Badge variant="filled" color={styles.primaryColor.replace('#', '')}>{edu.duration}</Badge>
                  </Group>
                  <Text size="md" fw={600} mb="md" style={{ color: styles.secondaryColor }}>
                    {edu.institution}
                  </Text>
                  {edu.description && (
                    <Text size="sm" style={{ lineHeight: 1.6 }}>
                      {edu.description}
                    </Text>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Grid.Col>

      <Grid.Col span={4}>
        {/* Skills */}
        {cvData.skills.length > 0 && (
          <Box mb="xl">
            <Title order={2} mb="md" style={{ 
              color: styles.primaryColor, 
              fontSize: '1.5rem',
              textAlign: 'center'
            }}>
              Skills
            </Title>
            <Stack gap="sm">
              {cvData.skills.map((skill) => (
                <Box key={skill.id} style={{
                  backgroundColor: styles.primaryColor,
                  color: 'white',
                  padding: '8px 15px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  fontWeight: 600
                }}>
                  {skill.name}
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        {/* Languages */}
        {cvData.languages.length > 0 && (
          <Box>
            <Title order={2} mb="md" style={{ 
              color: styles.primaryColor, 
              fontSize: '1.5rem',
              textAlign: 'center'
            }}>
              Languages
            </Title>
            <Stack gap="sm">
              {cvData.languages.map((lang) => (
                <Box key={lang.id} style={{
                  backgroundColor: styles.accentColor,
                  padding: '10px 15px',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <Text fw={600} style={{ color: styles.primaryColor }}>{lang.name}</Text>
                  <Text size="sm">{lang.level}</Text>
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Grid.Col>
    </Grid>
  </Paper>
);

// Professional CV Layout
const ProfessionalCV = ({ cvData, styles }) => (
  <Paper id="cv-preview" className="cv-sheet" p="xl" style={{ ...basePreviewStyle, fontFamily: 'Times, serif' }}>
    {/* Professional Header */}
    <Box mb="xl" style={{ textAlign: 'center', borderBottom: `2px solid ${styles.primaryColor}`, paddingBottom: '20px' }}>
      <Title order={1} mb="sm" style={{ color: styles.primaryColor, fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
        {cvData.personalInfo.fullName || 'Your Name'}
      </Title>
      <Group gap="xl" justify="center" mb="md">
        <Text size="sm" style={{ color: styles.textColor }}>{cvData.personalInfo.email}</Text>
        <Text size="sm" style={{ color: styles.textColor }}>|</Text>
        <Text size="sm" style={{ color: styles.textColor }}>{cvData.personalInfo.phone}</Text>
        <Text size="sm" style={{ color: styles.textColor }}>|</Text>
        <Text size="sm" style={{ color: styles.textColor }}>{cvData.personalInfo.address}</Text>
      </Group>
      {cvData.personalInfo.summary && (
        <Text size="md" style={{ lineHeight: 1.6, maxWidth: '80%', margin: '0 auto', color: styles.textColor }}>
          {cvData.personalInfo.summary}
        </Text>
      )}
    </Box>

    {/* Experience */}
    {cvData.experience.length > 0 && (
      <Box mb="xl">
        <Title order={2} mb="md" style={{ 
          color: styles.primaryColor, 
          fontSize: '1.3rem', 
          textTransform: 'uppercase',
          letterSpacing: '1px',
          borderBottom: `1px solid ${styles.primaryColor}`,
          paddingBottom: '5px'
        }}>
          Professional Experience
        </Title>
        <Stack gap="lg">
          {cvData.experience.map((exp) => (
            <Box key={exp.id}>
              <Group justify="space-between" mb="xs">
                <Text fw={700} size="md" style={{ color: styles.primaryColor }}>{exp.position}</Text>
                <Text size="sm" style={{ color: styles.textColor, fontStyle: 'italic' }}>{exp.duration}</Text>
              </Group>
              <Text size="md" fw={600} mb="sm" style={{ color: styles.secondaryColor }}>
                {exp.company}
              </Text>
              {exp.description && (
                <Text size="sm" style={{ lineHeight: 1.6, color: styles.textColor }}>
                  {exp.description}
                </Text>
              )}
            </Box>
          ))}
        </Stack>
      </Box>
    )}

    {/* Education */}
    {cvData.education.length > 0 && (
      <Box mb="xl">
        <Title order={2} mb="md" style={{ 
          color: styles.primaryColor, 
          fontSize: '1.3rem', 
          textTransform: 'uppercase',
          letterSpacing: '1px',
          borderBottom: `1px solid ${styles.primaryColor}`,
          paddingBottom: '5px'
        }}>
          Education
        </Title>
        <Stack gap="lg">
          {cvData.education.map((edu) => (
            <Box key={edu.id}>
              <Group justify="space-between" mb="xs">
                <Text fw={700} size="md" style={{ color: styles.primaryColor }}>{edu.degree}</Text>
                <Text size="sm" style={{ color: styles.textColor, fontStyle: 'italic' }}>{edu.duration}</Text>
              </Group>
              <Text size="md" fw={600} mb="sm" style={{ color: styles.secondaryColor }}>
                {edu.institution}
              </Text>
              {edu.description && (
                <Text size="sm" style={{ lineHeight: 1.6, color: styles.textColor }}>
                  {edu.description}
                </Text>
              )}
            </Box>
          ))}
        </Stack>
      </Box>
    )}

    {/* Skills and Languages */}
    <Grid>
      <Grid.Col span={6}>
        {cvData.skills.length > 0 && (
          <Box mb="xl">
            <Title order={2} mb="md" style={{ 
              color: styles.primaryColor, 
              fontSize: '1.3rem', 
              textTransform: 'uppercase',
              letterSpacing: '1px',
              borderBottom: `1px solid ${styles.primaryColor}`,
              paddingBottom: '5px'
            }}>
              Core Competencies
            </Title>
            <Text size="sm" style={{ lineHeight: 1.8, color: styles.textColor }}>
              {cvData.skills.map(skill => skill.name).join(' • ')}
            </Text>
          </Box>
        )}
      </Grid.Col>
      <Grid.Col span={6}>
        {cvData.languages.length > 0 && (
          <Box>
            <Title order={2} mb="md" style={{ 
              color: styles.primaryColor, 
              fontSize: '1.3rem', 
              textTransform: 'uppercase',
              letterSpacing: '1px',
              borderBottom: `1px solid ${styles.primaryColor}`,
              paddingBottom: '5px'
            }}>
              Languages
            </Title>
            <Stack gap="xs">
              {cvData.languages.map((lang) => (
                <Text key={lang.id} size="sm" style={{ color: styles.textColor }}>
                  <strong>{lang.name}:</strong> {lang.level}
                </Text>
              ))}
            </Stack>
          </Box>
        )}
      </Grid.Col>
    </Grid>
  </Paper>
);

// Compact CV Layout
const CompactCV = ({ cvData, styles }) => (
  <Paper id="cv-preview" className="cv-sheet" p="md" style={{ ...basePreviewStyle, fontFamily: 'Arial, sans-serif', fontSize: '12px' }}>
    <Grid>
      <Grid.Col span={4} style={{ backgroundColor: styles.accentColor, padding: '20px' }}>
        {/* Sidebar */}
        <Box mb="lg">
          <Title order={1} mb="xs" style={{ color: styles.primaryColor, fontSize: '1.8rem' }}>
            {cvData.personalInfo.fullName || 'Your Name'}
          </Title>
          <Stack gap="xs">
            <Text size="xs">{cvData.personalInfo.email}</Text>
            <Text size="xs">{cvData.personalInfo.phone}</Text>
            <Text size="xs">{cvData.personalInfo.address}</Text>
          </Stack>
        </Box>

        {/* Skills */}
        {cvData.skills.length > 0 && (
          <Box mb="lg">
            <Title order={3} mb="sm" style={{ color: styles.primaryColor, fontSize: '1rem' }}>
              SKILLS
            </Title>
            <Stack gap="xs">
              {cvData.skills.map((skill) => (
                <Text key={skill.id} size="xs" style={{ 
                  backgroundColor: styles.primaryColor, 
                  color: 'white', 
                  padding: '2px 8px', 
                  borderRadius: '3px',
                  fontSize: '10px'
                }}>
                  {skill.name}
                </Text>
              ))}
            </Stack>
          </Box>
        )}

        {/* Languages */}
        {cvData.languages.length > 0 && (
          <Box>
            <Title order={3} mb="sm" style={{ color: styles.primaryColor, fontSize: '1rem' }}>
              LANGUAGES
            </Title>
            <Stack gap="xs">
              {cvData.languages.map((lang) => (
                <Box key={lang.id}>
                  <Text size="xs" fw={600}>{lang.name}</Text>
                  <Text size="xs" c="dimmed">{lang.level}</Text>
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Grid.Col>

      <Grid.Col span={8} style={{ padding: '20px' }}>
        {/* Summary */}
        {cvData.personalInfo.summary && (
          <Box mb="lg">
            <Title order={3} mb="sm" style={{ color: styles.primaryColor, fontSize: '1rem' }}>
              PROFILE
            </Title>
            <Text size="xs" style={{ lineHeight: 1.4 }}>
              {cvData.personalInfo.summary}
            </Text>
          </Box>
        )}

        {/* Experience */}
        {cvData.experience.length > 0 && (
          <Box mb="lg">
            <Title order={3} mb="sm" style={{ color: styles.primaryColor, fontSize: '1rem' }}>
              EXPERIENCE
            </Title>
            <Stack gap="sm">
              {cvData.experience.map((exp) => (
                <Box key={exp.id}>
                  <Group justify="space-between" mb={2}>
                    <Text fw={600} size="xs">{exp.position}</Text>
                    <Text size="xs" c="dimmed">{exp.duration}</Text>
                  </Group>
                  <Text size="xs" fw={500} mb={2} style={{ color: styles.secondaryColor }}>
                    {exp.company}
                  </Text>
                  {exp.description && (
                    <Text size="xs" style={{ lineHeight: 1.3 }}>
                      {exp.description}
                    </Text>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        )}

        {/* Education */}
        {cvData.education.length > 0 && (
          <Box>
            <Title order={3} mb="sm" style={{ color: styles.primaryColor, fontSize: '1rem' }}>
              EDUCATION
            </Title>
            <Stack gap="sm">
              {cvData.education.map((edu) => (
                <Box key={edu.id}>
                  <Group justify="space-between" mb={2}>
                    <Text fw={600} size="xs">{edu.degree}</Text>
                    <Text size="xs" c="dimmed">{edu.duration}</Text>
                  </Group>
                  <Text size="xs" fw={500} mb={2} style={{ color: styles.secondaryColor }}>
                    {edu.institution}
                  </Text>
                  {edu.description && (
                    <Text size="xs" style={{ lineHeight: 1.3 }}>
                      {edu.description}
                    </Text>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        )}
      </Grid.Col>
    </Grid>
  </Paper>
);

export default CVGenerator;
