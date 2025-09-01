import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  Plus, 
  X, 
  Upload, 
  MapPin, 
  Calendar, 
  Clock, 
  AlertTriangle,
  Save,
  Send,
  ArrowLeft,
  Users,
  FileText,
  Image,
  Video,
  Trash2
} from 'lucide-react';
import { AnnouncementType, CompensationType } from '../types';

const PublishAnnouncement: React.FC = () => {
  const { user } = useAuth();
  
  // Tous les hooks doivent être appelés au début, avant toute logique conditionnelle
  const [announcementType, setAnnouncementType] = useState<AnnouncementType>('simple');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    subcategory: '',
    location: '',
    date: '',
    deadline: '',
    isUrgent: false,
    compensation: 'paid' as CompensationType,
    compensationDetails: '',
    skills: [] as string[],
    tags: [] as string[],
    mediaFiles: [] as File[],
    projectRoles: [] as Array<{
      title: string;
      description: string;
      requirements: string[];
      compensation: CompensationType;
      compensationDetails: string;
    }>
  });

  const [newSkill, setNewSkill] = useState('');
  const [newTag, setNewTag] = useState('');
  const [newRequirement, setNewRequirement] = useState('');



  const categories = [
    { id: 'creation', label: 'Création', subcategories: ['photo', 'video', 'montage', 'vfx'] },
    { id: 'service', label: 'Service', subcategories: ['editing', 'copyright', 'consulting', 'training'] },
    { id: 'figurant', label: 'Figurant', subcategories: ['model', 'character', 'extra', 'stunt'] },
    { id: 'project', label: 'Projet', subcategories: ['collaboration', 'association', 'startup', 'event'] }
  ];

  const compensations = [
    { id: 'paid', label: 'Payé' },
    { id: 'volunteer', label: 'Bénévole' },
    { id: 'service-exchange', label: 'Service contre service' },
    { id: 'collaboration', label: 'Collaboration' },
    { id: 'partnership', label: 'Partenariat' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      handleInputChange('skills', [...formData.skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    handleInputChange('skills', formData.skills.filter(s => s !== skill));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      handleInputChange('tags', [...formData.tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    handleInputChange('tags', formData.tags.filter(t => t !== tag));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    handleInputChange('mediaFiles', [...formData.mediaFiles, ...files]);
  };

  const handleRemoveFile = (index: number) => {
    handleInputChange('mediaFiles', formData.mediaFiles.filter((_, i) => i !== index));
  };

  const handleAddProjectRole = () => {
    handleInputChange('projectRoles', [
      ...formData.projectRoles,
      {
        title: '',
        description: '',
        requirements: [],
        compensation: 'volunteer',
        compensationDetails: ''
      }
    ]);
  };

  const handleUpdateProjectRole = (index: number, field: string, value: any) => {
    const updatedRoles = [...formData.projectRoles];
    updatedRoles[index] = { ...updatedRoles[index], [field]: value };
    handleInputChange('projectRoles', updatedRoles);
  };

  const handleRemoveProjectRole = (index: number) => {
    handleInputChange('projectRoles', formData.projectRoles.filter((_, i) => i !== index));
  };

  const handleAddRequirement = (roleIndex: number) => {
    if (newRequirement.trim()) {
      const updatedRoles = [...formData.projectRoles];
      updatedRoles[roleIndex].requirements.push(newRequirement.trim());
      handleInputChange('projectRoles', updatedRoles);
      setNewRequirement('');
    }
  };

  const handleRemoveRequirement = (roleIndex: number, requirementIndex: number) => {
    const updatedRoles = [...formData.projectRoles];
    updatedRoles[roleIndex].requirements.splice(requirementIndex, 1);
    handleInputChange('projectRoles', updatedRoles);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    // Logique de soumission
  };

  const canProceed = () => {
    if (step === 1) {
      return formData.title && formData.description && formData.category;
    }
    if (step === 2) {
      return formData.location && formData.date;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Plus className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Publier une annonce</h1>
              <p className="text-muted-foreground">
                Créez une annonce pour trouver des collaborateurs
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-4 mb-6">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNumber 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-8 h-0.5 ${
                    step > stepNumber ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informations de base</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Announcement Type */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Type d'annonce</label>
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        type="button"
                        variant={announcementType === 'simple' ? 'primary' : 'outline'}
                        className="h-20 flex-col gap-2"
                        onClick={() => setAnnouncementType('simple')}
                      >
                        <FileText className="h-5 w-5" />
                        <span>Annonce simple</span>
                      </Button>
                      <Button
                        type="button"
                        variant={announcementType === 'project' ? 'primary' : 'outline'}
                        className="h-20 flex-col gap-2"
                        onClick={() => setAnnouncementType('project')}
                      >
                        <Users className="h-5 w-5" />
                        <span>Projet</span>
                      </Button>
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Titre *</label>
                    <Input
                      placeholder="Titre de votre annonce"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      required
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Catégorie *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="w-full p-2 border rounded-md bg-background"
                      required
                    >
                      <option value="">Sélectionner une catégorie</option>
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subcategory */}
                  {formData.category && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">Sous-catégorie</label>
                      <select
                        value={formData.subcategory}
                        onChange={(e) => handleInputChange('subcategory', e.target.value)}
                        className="w-full p-2 border rounded-md bg-background"
                      >
                        <option value="">Sélectionner une sous-catégorie</option>
                        {categories
                          .find(c => c.id === formData.category)
                          ?.subcategories.map(sub => (
                            <option key={sub} value={sub}>
                              {sub.charAt(0).toUpperCase() + sub.slice(1)}
                            </option>
                          ))}
                      </select>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Description *</label>
                    <textarea
                      placeholder="Décrivez votre projet ou besoin..."
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className="w-full p-3 border rounded-md bg-background min-h-32 resize-vertical"
                      required
                    />
                  </div>

                  {/* Urgent */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="urgent"
                      checked={formData.isUrgent}
                      onChange={(e) => handleInputChange('isUrgent', e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="urgent" className="text-sm">
                      Annonce urgente
                    </label>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Détails et localisation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Location */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Localisation *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Ville, pays"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  {/* Date */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  {/* Deadline */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Date limite</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => handleInputChange('deadline', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Compensation */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Type de rémunération</label>
                    <select
                      value={formData.compensation}
                      onChange={(e) => handleInputChange('compensation', e.target.value)}
                      className="w-full p-2 border rounded-md bg-background"
                    >
                      {compensations.map(compensation => (
                        <option key={compensation.id} value={compensation.id}>
                          {compensation.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Compensation Details */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Détails de rémunération</label>
                    <Input
                      placeholder="Montant, conditions, etc."
                      value={formData.compensationDetails}
                      onChange={(e) => handleInputChange('compensationDetails', e.target.value)}
                    />
                  </div>

                  {/* Skills */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Compétences recherchées</label>
                    <div className="flex gap-2 mb-2">
                      <Input
                        placeholder="Ajouter une compétence"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                      />
                      <Button type="button" onClick={handleAddSkill}>
                        Ajouter
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {skill}
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(skill)}
                            className="ml-1 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tags</label>
                    <div className="flex gap-2 mb-2">
                      <Input
                        placeholder="Ajouter un tag"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      />
                      <Button type="button" onClick={handleAddTag}>
                        Ajouter
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="flex items-center gap-1">
                          {tag}
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="ml-1 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 3: Media and Project Roles */}
          {step === 3 && (
            <div className="space-y-6">
              {/* Media Upload */}
              <Card>
                <CardHeader>
                  <CardTitle>Médias</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Glissez-déposez vos images ou vidéos ici
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload">
                      <Button variant="outline" asChild>
                        <span>Sélectionner des fichiers</span>
                      </Button>
                    </label>
                  </div>

                  {/* File List */}
                  {formData.mediaFiles.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {formData.mediaFiles.map((file, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`File ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveFile(index)}
                            className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Project Roles (only for project type) */}
              {announcementType === 'project' && (
                <Card>
                  <CardHeader>
                    <CardTitle>Rôles du projet</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {formData.projectRoles.map((role, roleIndex) => (
                      <div key={roleIndex} className="border rounded-lg p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">Rôle {roleIndex + 1}</h4>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveProjectRole(roleIndex)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Titre</label>
                          <Input
                            placeholder="Titre du rôle"
                            value={role.title}
                            onChange={(e) => handleUpdateProjectRole(roleIndex, 'title', e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Description</label>
                          <textarea
                            placeholder="Description du rôle"
                            value={role.description}
                            onChange={(e) => handleUpdateProjectRole(roleIndex, 'description', e.target.value)}
                            className="w-full p-2 border rounded-md bg-background min-h-20 resize-vertical"
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Exigences</label>
                          <div className="flex gap-2 mb-2">
                            <Input
                              placeholder="Ajouter une exigence"
                              value={newRequirement}
                              onChange={(e) => setNewRequirement(e.target.value)}
                              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement(roleIndex))}
                            />
                            <Button type="button" onClick={() => handleAddRequirement(roleIndex)}>
                              Ajouter
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {role.requirements.map((req, reqIndex) => (
                              <Badge key={reqIndex} variant="secondary" className="flex items-center gap-1">
                                {req}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveRequirement(roleIndex, reqIndex)}
                                  className="ml-1 hover:text-destructive"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium mb-2 block">Rémunération</label>
                            <select
                              value={role.compensation}
                              onChange={(e) => handleUpdateProjectRole(roleIndex, 'compensation', e.target.value)}
                              className="w-full p-2 border rounded-md bg-background"
                            >
                              {compensations.map(compensation => (
                                <option key={compensation.id} value={compensation.id}>
                                  {compensation.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-2 block">Détails</label>
                            <Input
                              placeholder="Détails de rémunération"
                              value={role.compensationDetails}
                              onChange={(e) => handleUpdateProjectRole(roleIndex, 'compensationDetails', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddProjectRole}
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Ajouter un rôle
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Précédent
            </Button>

            <div className="flex gap-2">
              <Button type="button" variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Enregistrer
              </Button>
              
              {step < 3 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                >
                  Suivant
                </Button>
              ) : (
                <Button type="submit">
                  <Send className="h-4 w-4 mr-2" />
                  Publier l'annonce
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublishAnnouncement;
