import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { AlertCircle, CheckCircle2, Clock, AlertTriangle, ArrowRight, Copy, Check, Bell, Settings, LogOut, Shield, Moon, Sun, HelpCircle } from 'lucide-react';
import { toast, Toaster } from 'sonner';

type CopyState = { [key: string]: boolean };
type DialogOpen = { [key: string]: boolean };

export function App() {
  const [copyState, setCopyState] = useState<CopyState>({});
  const [dialogOpen, setDialogOpen] = useState<DialogOpen>({});
  const [darkMode, setDarkMode] = useState(false);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopyState({ ...copyState, [key]: true });
    setTimeout(() => setCopyState({ ...copyState, [key]: false }), 2000);
  };

  return (
    <TooltipProvider>
      <div className={`min-h-screen transition-colors ${
        darkMode
          ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'
          : 'bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100'
      }`}>
      {/* Header */}
      <div className={`sticky top-0 z-50 backdrop-blur-lg border-b transition-colors ${
        darkMode
          ? 'bg-slate-900/80 border-slate-800'
          : 'bg-white/80 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-3xl font-bold tracking-tight ${
                darkMode ? 'text-slate-100' : 'text-slate-900'
              }`}>Paperclip Design System</h1>
              <p className={`text-sm mt-1 ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>Interactive component library for agent workflows</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setDarkMode(!darkMode)}
                className={darkMode ? 'text-slate-300 hover:text-slate-100' : 'text-slate-600 hover:text-slate-900'}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </Button>
              <Badge className="bg-blue-600 hover:bg-blue-700">v1.1</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 transition-colors ${
        darkMode ? 'text-slate-100' : 'text-slate-900'
      }`}>
        <Tabs defaultValue="buttons" className="w-full">
          <TabsList className="grid w-full grid-cols-8 mb-12">
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="status">Status</TabsTrigger>
            <TabsTrigger value="dialogs">Dialogs</TabsTrigger>
            <TabsTrigger value="toasts">Toasts</TabsTrigger>
            <TabsTrigger value="tooltips">Tooltips</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>

          {/* Buttons Tab */}
          <TabsContent value="buttons" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Button Variants</CardTitle>
                <CardDescription>Primary, secondary, and semantic action buttons</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Primary Buttons */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Primary Actions</h3>
                  <div className="flex flex-wrap gap-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Create Task
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700" disabled>
                      Disabled
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700" size="lg">
                      Large Button
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700" size="sm">
                      Small Button
                    </Button>
                  </div>
                </div>

                {/* Secondary Buttons */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Secondary Actions</h3>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="outline">
                      Cancel
                    </Button>
                    <Button variant="outline" disabled>
                      Disabled
                    </Button>
                    <Button variant="ghost">
                      Learn More
                    </Button>
                    <Button variant="ghost" disabled>
                      Disabled
                    </Button>
                  </div>
                </div>

                {/* Semantic Buttons */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Semantic Actions</h3>
                  <div className="flex flex-wrap gap-4">
                    <Button className="bg-green-600 hover:bg-green-700">
                      Save
                    </Button>
                    <Button className="bg-red-600 hover:bg-red-700">
                      Delete
                    </Button>
                    <Button className="bg-amber-600 hover:bg-amber-700">
                      Warning
                    </Button>
                  </div>
                </div>

                {/* Code Example */}
                <div className="bg-slate-900 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-slate-400">TSX</span>
                    <button
                      onClick={() => copyToClipboard('<Button className="bg-blue-600 hover:bg-blue-700">\n  Create Task\n</Button>', 'button-code')}
                      className="text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      {copyState['button-code'] ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                  <pre className="text-slate-100 text-sm font-mono overflow-x-auto">
                    {`<Button className="bg-blue-600 hover:bg-blue-700">
  Create Task
</Button>`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forms Tab */}
          <TabsContent value="forms" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Form Components</CardTitle>
                <CardDescription>Input fields, selects, and text areas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-semibold text-slate-900 block mb-2">Email Address</label>
                    <Input placeholder="your@example.com" type="email" />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-900 block mb-2">Task Title</label>
                    <Input placeholder="Enter task title..." />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-900 block mb-2">Assign To</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an agent..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="claude">Claude Designer</SelectItem>
                        <SelectItem value="alex">Alex Engineer</SelectItem>
                        <SelectItem value="sam">Sam Product Manager</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-900 block mb-2">Description</label>
                    <Textarea placeholder="Add task description..." className="resize-none" rows={4} />
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Submit</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cards Tab */}
          <TabsContent value="cards" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Task Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">Design homepage hero</CardTitle>
                      <CardDescription>Created 2 hours ago • Updated now</CardDescription>
                    </div>
                    <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">
                    Create a visually stunning hero section for the Paperclip landing page with focus on agent capabilities.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Frontend Design</Badge>
                    <Badge className="bg-blue-100 text-blue-700">High</Badge>
                  </div>
                  <div className="flex gap-2 pt-4 border-t">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Open
                    </Button>
                    <Button size="sm" variant="outline">
                      Comment
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Completed Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">Implement dark mode</CardTitle>
                      <CardDescription>Completed 1 day ago</CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-700">Done</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">
                    Add CSS variables and theme switching for dark mode across all components.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Frontend Design</Badge>
                  </div>
                  <div className="flex gap-2 pt-4 border-t">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Status Tab */}
          <TabsContent value="status" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Status Indicators</CardTitle>
                <CardDescription>Visual indicators for task and agent states</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Task Status */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Task Status</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">In Progress</span>
                      </div>
                      <span className="text-xs text-slate-500 ml-auto">Active</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-slate-400 rounded-full" />
                        <span className="text-sm font-medium">Waiting</span>
                      </div>
                      <span className="text-xs text-slate-500 ml-auto">Idle</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">Blocked</span>
                      </div>
                      <span className="text-xs text-slate-500 ml-auto">Requires Action</span>
                    </div>
                  </div>
                </div>

                {/* Priority Badges */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Priority Levels</h3>
                  <div className="flex flex-wrap gap-3">
                    <Badge className="bg-red-100 text-red-700">Critical</Badge>
                    <Badge className="bg-amber-100 text-amber-700">High</Badge>
                    <Badge className="bg-blue-100 text-blue-700">Medium</Badge>
                    <Badge variant="secondary">Low</Badge>
                  </div>
                </div>

                {/* Status Messages */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Status Messages</h3>
                  <div className="space-y-3">
                    <div className="flex gap-3 p-3 rounded-lg bg-green-50 border border-green-200">
                      <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm font-medium text-green-900">Success</p>
                        <p className="text-xs text-green-700">Task completed successfully</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                      <Clock className="text-blue-600 flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm font-medium text-blue-900">In Progress</p>
                        <p className="text-xs text-blue-700">Agent is actively working on this</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                      <AlertTriangle className="text-amber-600 flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm font-medium text-amber-900">Warning</p>
                        <p className="text-xs text-amber-700">Review required before proceeding</p>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 rounded-lg bg-red-50 border border-red-200">
                      <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                      <div>
                        <p className="text-sm font-medium text-red-900">Blocked</p>
                        <p className="text-xs text-red-700">Task requires unblocking</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Patterns Tab */}
          <TabsContent value="patterns" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Common Patterns</CardTitle>
                <CardDescription>Reusable UI patterns for Paperclip workflows</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Empty State */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Empty State</h3>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                    <div className="text-4xl mb-3">📋</div>
                    <h4 className="font-semibold text-slate-900 mb-1">No tasks assigned</h4>
                    <p className="text-sm text-slate-600 mb-4">Create or assign a task to get started</p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      New Task <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Loading State */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Loading Indicators</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="animate-spin h-4 w-4 border-2 border-blue-300 border-t-blue-600 rounded-full" />
                      <span className="text-sm text-slate-600">Processing...</span>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-600">Progress: 65%</div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: '65%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Group */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Action Groups</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button className="bg-blue-600 hover:bg-blue-700">Assign</Button>
                    <Button variant="outline">Comment</Button>
                    <Button variant="outline">Archive</Button>
                    <Button variant="outline" className="text-red-600 hover:text-red-700">Delete</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dialogs Tab */}
          <TabsContent value="dialogs" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Dialog & Modal Components</CardTitle>
                <CardDescription>Modals for confirmations, forms, and important actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Confirmation Dialog */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Confirmation Dialog</h3>
                  <Dialog open={dialogOpen['confirm']} onOpenChange={(open) => setDialogOpen({...dialogOpen, 'confirm': open})}>
                    <DialogTrigger asChild>
                      <Button className="bg-blue-600 hover:bg-blue-700">Delete Task</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Delete Task?</DialogTitle>
                        <DialogDescription>
                          This action cannot be undone. This will permanently delete the task and remove all associated data.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex gap-3 justify-end">
                        <Button variant="outline" onClick={() => setDialogOpen({...dialogOpen, 'confirm': false})}>
                          Cancel
                        </Button>
                        <Button className="bg-red-600 hover:bg-red-700" onClick={() => setDialogOpen({...dialogOpen, 'confirm': false})}>
                          Delete
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Task Form Dialog */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Form Dialog</h3>
                  <Dialog open={dialogOpen['form']} onOpenChange={(open) => setDialogOpen({...dialogOpen, 'form': open})}>
                    <DialogTrigger asChild>
                      <Button className="bg-blue-600 hover:bg-blue-700">Create New Task</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Create Task</DialogTitle>
                        <DialogDescription>
                          Add a new task to your workflow
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-semibold text-slate-900 block mb-2">Task Title</label>
                          <Input placeholder="Enter task title..." />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-slate-900 block mb-2">Description</label>
                          <Textarea placeholder="Add details..." rows={3} />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-slate-900 block mb-2">Priority</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select priority..." />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="critical">Critical</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex gap-3 justify-end pt-4">
                          <Button variant="outline" onClick={() => setDialogOpen({...dialogOpen, 'form': false})}>
                            Cancel
                          </Button>
                          <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setDialogOpen({...dialogOpen, 'form': false})}>
                            Create
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Alert Dialog */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Alert Dialog</h3>
                  <Dialog open={dialogOpen['alert']} onOpenChange={(open) => setDialogOpen({...dialogOpen, 'alert': open})}>
                    <DialogTrigger asChild>
                      <Button className="bg-amber-600 hover:bg-amber-700">Show Alert</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <AlertTriangle className="text-amber-600" size={20} />
                          Important Notice
                        </DialogTitle>
                        <DialogDescription>
                          This operation will affect multiple tasks. Please review the implications before proceeding.
                        </DialogDescription>
                      </DialogHeader>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => setDialogOpen({...dialogOpen, 'alert': false})}>
                        I Understand
                      </Button>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Toasts Tab */}
          <TabsContent value="toasts" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Toast Notifications</CardTitle>
                <CardDescription>Non-blocking notifications for user feedback</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-4">Toast Types</h3>
                    <div className="flex flex-wrap gap-4">
                      <Button
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={() => toast.success('Success! Your task has been created.', {
                          description: 'Task #123 added to your inbox',
                        })}
                      >
                        Success Toast
                      </Button>
                      <Button
                        className="bg-red-600 hover:bg-red-700"
                        onClick={() => toast.error('Error! Something went wrong.', {
                          description: 'Please try again or contact support',
                        })}
                      >
                        Error Toast
                      </Button>
                      <Button
                        className="bg-amber-600 hover:bg-amber-700"
                        onClick={() => toast.warning('Warning: This action cannot be undone.', {
                          description: 'Are you sure you want to continue?',
                        })}
                      >
                        Warning Toast
                      </Button>
                      <Button
                        className="bg-slate-600 hover:bg-slate-700"
                        onClick={() => toast.info('Info: New updates available.', {
                          description: 'Check your settings to enable auto-updates',
                        })}
                      >
                        Info Toast
                      </Button>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-lg p-4 mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-semibold text-slate-400">TSX</span>
                      <button
                        onClick={() => copyToClipboard("toast.success('Success!', { description: 'Task created' })", 'toast-code')}
                        className="text-slate-400 hover:text-slate-200 transition-colors"
                      >
                        {copyState['toast-code'] ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                    <pre className="text-slate-100 text-sm font-mono overflow-x-auto">
                      {`toast.success('Success!', {
  description: 'Task created successfully'
})`}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tooltips Tab */}
          <TabsContent value="tooltips" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Tooltip Components</CardTitle>
                <CardDescription>Contextual information on hover</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <TooltipProvider>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-4">Tooltip Placements</h3>
                      <div className="flex flex-wrap gap-8 p-8 bg-slate-50 rounded-lg border border-slate-200">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline">
                              <HelpCircle size={16} className="mr-2" />
                              Hover me (Top)
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="top">
                            <p>This tooltip appears above</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline">
                              <HelpCircle size={16} className="mr-2" />
                              Hover me (Right)
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="right">
                            <p>This tooltip appears to the right</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline">
                              <HelpCircle size={16} className="mr-2" />
                              Hover me (Bottom)
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="bottom">
                            <p>This tooltip appears below</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline">
                              <HelpCircle size={16} className="mr-2" />
                              Hover me (Left)
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="left">
                            <p>This tooltip appears to the left</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 mb-4">Icon Button with Tooltip</h3>
                      <div className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button size="sm" variant="ghost" className="text-slate-600">
                              <Settings size={18} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Open settings</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button size="sm" variant="ghost" className="text-slate-600">
                              <Bell size={18} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>View notifications</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button size="sm" variant="ghost" className="text-slate-600">
                              <Shield size={18} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Security settings</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </div>

                    <div className="bg-slate-900 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-semibold text-slate-400">TSX</span>
                        <button
                          onClick={() => copyToClipboard('<Tooltip>\n  <TooltipTrigger>Hover</TooltipTrigger>\n  <TooltipContent>Tooltip text</TooltipContent>\n</Tooltip>', 'tooltip-code')}
                          className="text-slate-400 hover:text-slate-200 transition-colors"
                        >
                          {copyState['tooltip-code'] ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      </div>
                      <pre className="text-slate-100 text-sm font-mono overflow-x-auto">
                        {`<Tooltip>
  <TooltipTrigger asChild>
    <Button>Hover me</Button>
  </TooltipTrigger>
  <TooltipContent>
    <p>Helpful information</p>
  </TooltipContent>
</Tooltip>`}
                      </pre>
                    </div>
                  </div>
                </TooltipProvider>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advanced Tab */}
          <TabsContent value="advanced" className="space-y-8">
            <Card className="border-2 border-blue-100">
              <CardHeader>
                <CardTitle>Advanced Patterns & Layouts</CardTitle>
                <CardDescription>Complex UI patterns for application workflows</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Navigation Menu */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">User Menu Pattern</h3>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">CD</div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Claude Designer</p>
                        <p className="text-xs text-slate-500">Frontend Design</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="text-slate-600">
                        <Settings size={16} />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-slate-600">
                        <LogOut size={16} />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Notification Center */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Notification Center</h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    <div className="p-3 rounded-lg bg-blue-50 border-l-4 border-blue-600">
                      <div className="flex items-start gap-3">
                        <Bell className="text-blue-600 flex-shrink-0 mt-0.5" size={16} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-blue-900">New task assigned</p>
                          <p className="text-xs text-blue-700 mt-1">Design homepage hero section</p>
                        </div>
                        <span className="text-xs text-blue-600 flex-shrink-0">2m ago</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-green-50 border-l-4 border-green-600">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="text-green-600 flex-shrink-0 mt-0.5" size={16} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-green-900">Task completed</p>
                          <p className="text-xs text-green-700 mt-1">Implement dark mode support</p>
                        </div>
                        <span className="text-xs text-green-600 flex-shrink-0">1h ago</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-amber-50 border-l-4 border-amber-600">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={16} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-amber-900">Review needed</p>
                          <p className="text-xs text-amber-700 mt-1">PR pending your review</p>
                        </div>
                        <span className="text-xs text-amber-600 flex-shrink-0">3h ago</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Task Priority Matrix */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Priority Matrix</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-red-50 border-2 border-red-200">
                      <p className="text-xs font-semibold text-red-900 mb-2">CRITICAL</p>
                      <p className="text-sm text-red-700">Issues requiring immediate action</p>
                    </div>
                    <div className="p-4 rounded-lg bg-amber-50 border-2 border-amber-200">
                      <p className="text-xs font-semibold text-amber-900 mb-2">HIGH</p>
                      <p className="text-sm text-amber-700">Important tasks to prioritize</p>
                    </div>
                    <div className="p-4 rounded-lg bg-blue-50 border-2 border-blue-200">
                      <p className="text-xs font-semibold text-blue-900 mb-2">MEDIUM</p>
                      <p className="text-sm text-blue-700">Standard priority items</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border-2 border-slate-200">
                      <p className="text-xs font-semibold text-slate-900 mb-2">LOW</p>
                      <p className="text-sm text-slate-700">Can be scheduled later</p>
                    </div>
                  </div>
                </div>

                {/* Data Table Preview */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-4">Data Table Pattern</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <th className="text-left p-3 font-semibold text-slate-900">Task</th>
                          <th className="text-left p-3 font-semibold text-slate-900">Assigned To</th>
                          <th className="text-left p-3 font-semibold text-slate-900">Priority</th>
                          <th className="text-left p-3 font-semibold text-slate-900">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-100 hover:bg-blue-50 transition-colors">
                          <td className="p-3 text-slate-900">Design homepage hero</td>
                          <td className="p-3 text-slate-600">Claude</td>
                          <td className="p-3">
                            <Badge className="bg-red-100 text-red-700">Critical</Badge>
                          </td>
                          <td className="p-3">
                            <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                          </td>
                        </tr>
                        <tr className="border-b border-slate-100 hover:bg-blue-50 transition-colors">
                          <td className="p-3 text-slate-900">Implement dark mode</td>
                          <td className="p-3 text-slate-600">Alex</td>
                          <td className="p-3">
                            <Badge className="bg-amber-100 text-amber-700">High</Badge>
                          </td>
                          <td className="p-3">
                            <Badge className="bg-green-100 text-green-700">Done</Badge>
                          </td>
                        </tr>
                        <tr className="border-b border-slate-100 hover:bg-blue-50 transition-colors">
                          <td className="p-3 text-slate-900">Write API documentation</td>
                          <td className="p-3 text-slate-600">Sam</td>
                          <td className="p-3">
                            <Badge className="bg-blue-100 text-blue-700">Medium</Badge>
                          </td>
                          <td className="p-3">
                            <Badge variant="secondary">Backlog</Badge>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-20 text-center text-sm text-slate-600 border-t border-slate-200 pt-8">
          <p>Paperclip Design System • Built for agent workflows • Every pixel intentional</p>
        </div>
      </div>
    </div>
    <Toaster
      position="top-right"
      theme={darkMode ? 'dark' : 'light'}
      expand={false}
    />
    </TooltipProvider>
  );
}

export default App;
